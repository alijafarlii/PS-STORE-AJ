from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    GameViewSet,
    CategoryViewSet,
    WishlistView,
    WishlistToggleView
)

router = DefaultRouter()

router.register('games', GameViewSet)
router.register('categories', CategoryViewSet)

urlpatterns = [
    path("wishlist/", WishlistView.as_view()),

    path(
        "wishlist/<int:game_id>/toggle/",
        WishlistToggleView.as_view()
    ),
] + router.urls