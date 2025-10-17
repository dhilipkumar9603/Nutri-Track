#core/urls.py
from rest_framework import routers
from .views import OrderViewSet, HealthIndexViewSet,StudentViewSet

router = routers.DefaultRouter()
router.register(r'orders', OrderViewSet)
router.register(r'health', HealthIndexViewSet)
router.register(r'students', StudentViewSet)
urlpatterns = router.urls