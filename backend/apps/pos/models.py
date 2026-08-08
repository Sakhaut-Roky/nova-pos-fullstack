"""
Tenant Schema POS & Sales Terminal Models.
Supports offline sync idempotency, multi-payment options, line-item pricing snapshots,
and cashier register session tracking.
"""

import uuid
from django.db import models
from django.conf import settings
from decimal import Decimal
from apps.inventory.models import ProductVariant, Warehouse


class Sale(models.Model):
    """
    Invoice / Order header for Point of Sale transactions.
    Supports offline sync idempotency via `idempotency_key`.
    """
    STATUS_CHOICES = (
        ('COMPLETED', 'Completed'),
        ('PENDING', 'Pending / Draft'),
        ('REFUNDED', 'Refunded'),
        ('CANCELLED', 'Cancelled'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    invoice_number = models.CharField(max_length=100, unique=True, db_index=True)
    
    # Offline sync idempotency key sent by Dexie.js background worker
    idempotency_key = models.CharField(max_length=255, unique=True, db_index=True)

    cashier = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.PROTECT, 
        related_name='processed_sales'
    )
    warehouse = models.ForeignKey(
        Warehouse, 
        on_delete=models.PROTECT, 
        related_name='sales'
    )

    customer_name = models.CharField(max_length=200, default='Walk-in Customer')
    customer_phone = models.CharField(max_length=50, blank=True, null=True)

    subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    discount_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    tax_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    grand_total = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='COMPLETED', db_index=True)
    is_offline_sync = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Sale"
        verbose_name_plural = "Sales"
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['invoice_number']),
            models.Index(fields=['idempotency_key']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        return f"Invoice #{self.invoice_number} - Total: ${self.grand_total} ({self.status})"


class SaleItem(models.Model):
    """
    Line items attached to a Sale transaction.
    Locks historical unit_price and tax_rate at the exact moment of sale.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    sale = models.ForeignKey(Sale, on_delete=models.CASCADE, related_name='items')
    variant = models.ForeignKey(ProductVariant, on_delete=models.PROTECT, related_name='sale_line_items')
    
    # Historical snapshot prices
    unit_price = models.DecimalField(max_digits=12, decimal_places=2)
    tax_rate = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('0.00'))
    
    quantity = models.DecimalField(max_digits=10, decimal_places=3, default=Decimal('1.000'))
    discount_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    total_price = models.DecimalField(max_digits=12, decimal_places=2)

    class Meta:
        verbose_name = "Sale Line Item"
        verbose_name_plural = "Sale Line Items"

    def __str__(self):
        return f"{self.variant.sku} x {self.quantity} = ${self.total_price}"


class Payment(models.Model):
    """
    Payment methods recorded against a Sale (Supports split payments: e.g. Cash + Card).
    """
    PAYMENT_METHODS = (
        ('CASH', 'Cash'),
        ('CARD_TERMINAL', 'POS Card Terminal'),
        ('STRIPE', 'Stripe Gateway'),
        ('PAYPAL', 'PayPal'),
        ('REGIONAL_WALLET', 'Regional Mobile Gateway'),
    )

    PAYMENT_STATUS = (
        ('SUCCESS', 'Success'),
        ('PENDING', 'Pending Verification'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    sale = models.ForeignKey(Sale, on_delete=models.CASCADE, related_name='payments')
    payment_method = models.CharField(max_length=50, choices=PAYMENT_METHODS, default='CASH')
    
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    transaction_reference = models.CharField(max_length=255, blank=True, null=True)
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default='SUCCESS')
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Payment"
        verbose_name_plural = "Payments"

    def __str__(self):
        return f"{self.payment_method} Payment for Invoice #{self.sale.invoice_number}: ${self.amount}"
