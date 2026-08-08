"""
DRF Serializers for POS & Sales domain.
Deeply nested serializer for receiving full cart payload and generating full invoices.
"""

from rest_framework import serializers
from apps.pos.models import Sale, SaleItem, Payment
from apps.inventory.serializers import ProductVariantSerializer


class SaleItemSerializer(serializers.ModelSerializer):
    variant_details = ProductVariantSerializer(source='variant', read_only=True)

    class Meta:
        model = SaleItem
        fields = [
            'id', 'variant', 'variant_details', 'unit_price', 'tax_rate',
            'quantity', 'discount_amount', 'total_price'
        ]


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'payment_method', 'amount', 'transaction_reference', 'status', 'created_at']


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True, read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)
    cashier_email = serializers.CharField(source='cashier.email', read_only=True)
    warehouse_code = serializers.CharField(source='warehouse.code', read_only=True)

    class Meta:
        model = Sale
        fields = [
            'id', 'invoice_number', 'idempotency_key', 'cashier', 'cashier_email',
            'warehouse', 'warehouse_code', 'customer_name', 'customer_phone',
            'subtotal', 'discount_amount', 'tax_amount', 'grand_total',
            'status', 'is_offline_sync', 'created_at', 'items', 'payments'
        ]


class CheckoutPayloadSerializer(serializers.Serializer):
    """Payload validation for POS checkout API endpoint."""
    warehouse_id = serializers.IntegerField()
    idempotency_key = serializers.CharField(max_length=255)
    customer_name = serializers.CharField(max_length=200, required=False, default='Walk-in Customer')
    customer_phone = serializers.CharField(max_length=50, required=False, allow_null=True)
    discount_amount = serializers.DecimalField(max_digits=12, decimal_places=2, required=False, default=0.00)
    is_offline_sync = serializers.BooleanField(required=False, default=False)

    cart_items = serializers.ListField(
        child=serializers.DictField(),
        allow_empty=False,
        help_text="List of items: [{'variant_id': 'uuid', 'quantity': 2, 'discount': 0}]"
    )
    payments = serializers.ListField(
        child=serializers.DictField(),
        allow_empty=False,
        help_text="List of payments: [{'method': 'CASH', 'amount': 50.00, 'reference': ''}]"
    )
