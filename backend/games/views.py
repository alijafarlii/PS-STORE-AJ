from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Game, Category
from .serializers import GameSerializer, CategorySerializer


class GameViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Game.objects.all().order_by('-created_at')
    serializer_class = GameSerializer
    permission_classes = [AllowAny]


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from .models import Wishlist, Game
from .serializers import WishlistSerializer


class WishlistView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        wishlist = Wishlist.objects.filter(
            user=request.user
        ).order_by("-created_at")

        serializer = WishlistSerializer(
            wishlist,
            many=True,
            context={"request": request}
        )

        return Response(serializer.data)


class WishlistToggleView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, game_id):

        game = get_object_or_404(Game, id=game_id)

        item, created = Wishlist.objects.get_or_create(
            user=request.user,
            game=game
        )

        if not created:

            item.delete()

            return Response({
                "added": False,
                "message": "Removed from wishlist"
            })

        return Response({
            "added": True,
            "message": "Added to wishlist"
        })