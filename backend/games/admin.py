from django.contrib import admin

from django.contrib import admin
from .models import Game, Category


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')


@admin.register(Game)
class GameAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'price',
        'discount_price',
        'platform',
        'category',
        'stock',
        'is_popular'
    )

    list_filter = (
        'platform',
        'category',
        'is_popular'
    )

    search_fields = ('name', 'description')

from .models import Wishlist


@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):

    list_display = ("user", "game", "created_at")

    search_fields = (
        "user__username",
        "game__name"
    )

    list_filter = ("created_at",)