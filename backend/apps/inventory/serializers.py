"""
DRF Serializers for Inventory Engine Domain.
Optimized with select_related / prefetch_related for high throughput.
"""

from rest_framework import serializers
from apps.inventory.models import (
    Category, Brand, Product, ProductVariant, Warehouse, Inventory, CompositeItem
)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'parent']


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ['id', 'name', 'description']


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    brand_name = serializers.CharField(source='brand.name', read_only=True, default='')

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'category', 'category_name', 
            'brand', 'brand_name', 'product_type', 'tax_rate', 'is_active'
        ]


class ProductVariantSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    tax_rate = serializers.DecimalField(source='product.tax_rate', max_digits=5, decimal_places=2, read_only=True)
    product_type = serializers.CharField(source='product.product_type', read_only=True)

    class Meta:
        model = ProductVariant
        fields = [
            'id', 'product', 'product_name', 'product_type', 'sku', 'barcode',
            'variant_name', 'cost_price', 'retail_price', 'wholesale_price',
            'tax_rate', 'is_active'
        ]


class InventorySerializer(serializers.ModelSerializer):
    variant_details = ProductVariantSerializer(source='variant', read_only=True)
    warehouse_name = serializers.CharField(source='warehouse.name', read_only=True)

    class Meta:
        model = Inventory
        fields = [
            'id', 'variant', 'variant_details', 'warehouse', 'warehouse_name',
            'quantity', 'min_stock_threshold', 'max_stock_threshold', 'allow_negative_stock'
        ]


class CompositeItemSerializer(serializers.ModelSerializer):
    raw_material_sku = serializers.CharField(source='raw_material_variant.sku', read_only=True)

    class Meta:
        model = CompositeItem
        fields = ['id', 'parent_variant', 'raw_material_variant', 'raw_material_sku', 'quantity_required']
