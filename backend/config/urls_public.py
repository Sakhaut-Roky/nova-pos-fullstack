from django.contrib import admin
from django.urls import path
from django.http import JsonResponse

def public_health_check(request):
    return JsonResponse({
        'status': 'online',
        'system': 'NovaPulse Multi-Tenant POS SaaS',
        'schema': 'public'
    })

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', public_health_check, name='public-health'),
]
