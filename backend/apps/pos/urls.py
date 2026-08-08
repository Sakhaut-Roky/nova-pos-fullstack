from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.pos.views import POSCheckoutView, SaleViewSet, OrderCreateView

router = DefaultRouter()
router.register(r'sales', SaleViewSet, basename='sale')

urlpatterns = [
    path('', include(router.urls)),
    path('orders/', OrderCreateView.as_view(), name='orders'),
    path('checkout/', POSCheckoutView.as_view(), name='pos-checkout'),
]
