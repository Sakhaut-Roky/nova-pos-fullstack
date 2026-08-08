"""
Inventory API ViewSets.
Optimized with select_related / prefetch_related for ultra-fast response times.
"""

from rest_framework import viewsets, permissions, filters
from apps.inventory.models import ProductVariant, Inventory, Product, Category
from apps.inventory.serializers import (
    ProductVariantSerializer, InventorySerializer, ProductSerializer, CategorySerializer
)


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.all().select_related('category', 'brand')
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'category__name']


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all().select_related('parent')
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]



class ProductVariantViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Returns active product variants.
    Optimized with `select_related('product', 'product__category', 'product__brand')`
    to completely eliminate N+1 queries during POS catalog lookup.
    """
    queryset = ProductVariant.objects.filter(is_active=True).select_related(
        'product', 'product__category', 'product__brand'
    )
    serializer_class = ProductVariantSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ['sku', 'barcode', 'variant_name', 'product__name']


class InventoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Returns warehouse inventory stock levels.
    Optimized with `select_related('variant', 'variant__product', 'warehouse')`.
    """
    queryset = Inventory.objects.all().select_related(
        'variant', 'variant__product', 'warehouse'
    )
    serializer_class = InventorySerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter]
    search_fields = ['variant__sku', 'variant__barcode', 'variant__product__name']

    def get_queryset(self):
        queryset = super().get_queryset()
        warehouse_id = self.request.query_params.get('warehouse')
        if warehouse_id:
            queryset = queryset.filter(warehouse_id=warehouse_id)
        return queryset
