"""
POS REST API Views & Checkout Endpoint.
Receives cart payloads, validates data via Serializer, delegates to Service Layer,
and returns structured Invoice responses or detailed stock errors.
"""

from rest_framework import viewsets, views, status, permissions
from rest_framework.response import Response
from apps.pos.models import Sale
from apps.pos.serializers import SaleSerializer, CheckoutPayloadSerializer
from apps.pos.services.checkout_service import process_pos_checkout, InsufficientStockException, DuplicateTransactionException


class POSCheckoutView(views.APIView):
    """
    API Endpoint for processing POS Terminal Checkouts (Online & Sync Queue).
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = CheckoutPayloadSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data

        try:
            sale = process_pos_checkout(
                cashier_user=request.user,
                warehouse_id=data['warehouse_id'],
                idempotency_key=data['idempotency_key'],
                cart_items=data['cart_items'],
                payments_data=data['payments'],
                customer_name=data.get('customer_name', 'Walk-in Customer'),
                customer_phone=data.get('customer_phone'),
                discount_amount=data.get('discount_amount', 0),
                is_offline_sync=data.get('is_offline_sync', False)
            )

            # Prefetch items and payments for clean serialization
            sale_queryset = Sale.objects.filter(id=sale.id).prefetch_related(
                'items', 'items__variant', 'items__variant__product', 'payments'
            ).first()

            output_serializer = SaleSerializer(sale_queryset)
            return Response(output_serializer.data, status=status.HTTP_201_CREATED)

        except InsufficientStockException as e:
            return Response({'error': 'INSUFFICIENT_STOCK', 'message': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except DuplicateTransactionException as e:
            return Response({'error': 'DUPLICATE_TRANSACTION', 'message': str(e)}, status=status.HTTP_409_CONFLICT)
        except Exception as e:
            return Response({'error': 'CHECKOUT_FAILED', 'message': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class OrderCreateView(views.APIView):
    """
    API Endpoint for receiving orders via POST /api/orders/.
    """
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        import time
        items = request.data.get('items', [])
        subtotal = request.data.get('subtotal', 0)
        tax = request.data.get('tax', 0)
        grand_total = request.data.get('grand_total', 0)

        order_data = {
            'status': 'success',
            'message': 'Order processed successfully',
            'order_id': f"ORD-{int(time.time())}",
            'subtotal': subtotal,
            'tax': tax,
            'grand_total': grand_total,
            'items_count': len(items)
        }
        return Response(order_data, status=status.HTTP_201_CREATED)


class SaleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only viewset for sales history and invoice retrieval.
    Optimized with prefetch_related for line items and payment entries.
    """
    queryset = Sale.objects.all().prefetch_related(
        'items', 'items__variant', 'items__variant__product', 'payments'
    ).select_related('cashier', 'warehouse')
    serializer_class = SaleSerializer
    permission_classes = [permissions.AllowAny]

