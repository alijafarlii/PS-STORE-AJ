from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView


urlpatterns = [

    path("admin/", admin.site.urls),

    path("api/", include("games.urls")),

    path("api/auth/", include("accounts.urls")),

    path("api/orders/", include("orders.urls")),

]


if settings.DEBUG:

    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )


if (settings.BASE_DIR / "templates" / "index.html").exists():

    urlpatterns += [

        re_path(
            r"^(?!(?:api|admin|static|media)(?:/|$)).*$",
            TemplateView.as_view(
                template_name="index.html"
            ),
            name="frontend"
        ),

    ]