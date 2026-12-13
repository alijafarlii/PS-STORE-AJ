#!/usr/bin/env bash

set -o errexit

cd frontend

npm ci

VITE_API_URL=/api npm run build

cd ../backend

pip install -r requirements.txt

mkdir -p templates
mkdir -p frontend_static

cp ../frontend/dist/index.html templates/index.html
cp -r ../frontend/dist/. frontend_static/
rm frontend_static/index.html

python manage.py collectstatic --noinput

python manage.py migrate