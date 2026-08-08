"""
Tenant Schema Inventory Engine Models.
Includes SKU variant management, multi-warehouse tracking, pessimistic stock constraints,
and Bill of Materials (BOM) composite item mapping.
"""

import uuid
from django.db import models
from django.db.models import Q, CheckConstraint
from django.core.validators import MinValueValidator
from decimal import Decimal


class Category(models.Model):
    """Hierarchical product category tree."""
    name = models.CharField(max_length=150, db_index=True)
    slug = models.SlugField(max_length=170, unique=True)
    parent = models.ForeignKey(
        'self', 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True, 
        related_name='children'
    )

    class Meta:
        verbose_name = "Category"
        verbose_name_plural = "Categories"
        ordering = ['name']

    def __str__(self):
        return f"{self.parent.name} -> {self.name}" if self.parent else self.name


class Brand(models.Model):
    """Product Brand entity."""
    name = models.CharField(max_length=150, unique=True)
    description = models.TextField(blank=True, null=True)

    class Meta:
        verbose_name = "Brand"
        verbose_name_plural = "Brands"

    def __str__(self):
        return self.name


class Product(models.Model):
    """
    Parent Product definition.
    Product Types:
      - STANDARD: Single standalone product with variants.
      - COMPOSITE: Bill of materials item (e.g. Burger made of buns, patties).
      - SERVICE: Non-physical service item with no inventory deduction.
    """
    PRODUCT_TYPES = (
        ('STANDARD', 'Standard Physical Product'),
        ('COMPOSITE', 'Composite / Bill of Materials (Recipe)'),
        ('SERVICE', 'Service / Non-inventory'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255, db_index=True)
    slug = models.SlugField(max_length=270, unique=True)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name='products')
    brand = models.ForeignKey(Brand, on_delete=models.SET_NULL, null=True, blank=True, related_name='products')
    product_type = models.CharField(max_length=20, choices=PRODUCT_TYPES, default='STANDARD')
    
    tax_rate = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        default=Decimal('0.00'),
        help_text="Percentage tax rate (e.g. 15.00 for 15%)"
    )
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Product"
        verbose_name_plural = "Products"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.product_type})"


class ProductVariant(models.Model):
    """
    Specific sellable SKU variant of a product (Size, Color, Unit, pricing).
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='variants')
    sku = models.CharField(max_length=100, unique=True, db_index=True)
    barcode = models.CharField(max_length=100, unique=True, null=True, blank=True, db_index=True)
    variant_name = models.CharField(max_length=100, help_text="e.g. Large / Red or 500ml")
    
    cost_price = models.DecimalField(
        max_digits=12, 
        decimal_places=2, 
        validators=[MinValueValidator(Decimal('0.00'))]
    )
    retail_price = models.DecimalField(
        max_digits=12, 
        decimal_places=2, 
        validators=[MinValueValidator(Decimal('0.00'))]
    )
    wholesale_price = models.DecimalField(
        max_digits=12, 
        decimal_places=2, 
        default=Decimal('0.00')
    )

    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Product Variant"
        verbose_name_plural = "Product Variants"
        indexes = [
            models.Index(fields=['sku']),
            models.Index(fields=['barcode']),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.variant_name} (SKU: {self.sku})"


class Warehouse(models.Model):
    """Warehouse / Outlet location entity."""
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=50, unique=True)
    address = models.TextField(blank=True, null=True)
    is_primary = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Warehouse"
        verbose_name_plural = "Warehouses"

    def __str__(self):
        return f"{self.name} ({self.code})"


class Inventory(models.Model):
    """
    Physical stock tracking per SKU variant per Warehouse.
    Includes DB-level CheckConstraints to strictly prevent stock dropping below 0.
    """
    variant = models.ForeignKey(ProductVariant, on_delete=models.CASCADE, related_name='stock_levels')
    warehouse = models.ForeignKey(Warehouse, on_delete=models.CASCADE, related_name='inventory_items')
    quantity = models.DecimalField(max_digits=12, decimal_places=3, default=Decimal('0.000'))
    
    min_stock_threshold = models.DecimalField(max_digits=12, decimal_places=3, default=Decimal('10.000'))
    max_stock_threshold = models.DecimalField(max_digits=12, decimal_places=3, default=Decimal('1000.000'))
    
    allow_negative_stock = models.BooleanField(
        default=False, 
        help_text="If True, overrides negative check constraint for this item."
    )

    class Meta:
        verbose_name = "Inventory Stock"
        verbose_name_plural = "Inventory Stocks"
        unique_together = ('variant', 'warehouse')
        constraints = [
            CheckConstraint(
                check=Q(quantity__gte=0) | Q(allow_negative_stock=True),
                name='prevent_negative_stock_quantity'
            )
        ]

    def __str__(self):
        return f"{self.variant.sku} @ {self.warehouse.code}: {self.quantity}"


class CompositeItem(models.Model):
    """
    Bill of Materials (BOM) mapping for composite products.
    Example: 1 Double Cheeseburger (parent_variant) deducts 2 Beef Patties (raw_material_variant).
    """
    parent_variant = models.ForeignKey(
        ProductVariant, 
        on_delete=models.CASCADE, 
        related_name='bom_components'
    )
    raw_material_variant = models.ForeignKey(
        ProductVariant, 
        on_delete=models.CASCADE, 
        related_name='used_in_bom'
    )
    quantity_required = models.DecimalField(
        max_digits=10, 
        decimal_places=3,
        validators=[MinValueValidator(Decimal('0.001'))]
    )

    class Meta:
        verbose_name = "Composite Item (BOM)"
        verbose_name_plural = "Composite Items (BOM)"
        unique_together = ('parent_variant', 'raw_material_variant')

    def __str__(self):
        return f"{self.parent_variant.sku} requires {self.quantity_required} of {self.raw_material_variant.sku}"
