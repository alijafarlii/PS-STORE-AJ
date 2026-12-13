from rest_framework import serializers
from .models import Game, Category


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class GameSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Game
        fields = '__all__'

from .models import Wishlist


class WishlistSerializer(serializers.ModelSerializer):

    game = GameSerializer(read_only=True)

    class Meta:
        model = Wishlist

        fields = [
            "id",
            "game",
            "created_at"
        ]