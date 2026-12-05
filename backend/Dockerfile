FROM php:8.2-apache

# Install PDO MySQL extension and enable Apache mod_rewrite for .htaccess routing
RUN docker-php-ext-install pdo pdo_mysql \
    && a2enmod rewrite

# Allow .htaccess overrides inside /var/www/html/backend
RUN printf '<Directory /var/www/html/backend>\n\
    Options -Indexes +FollowSymLinks\n\
    AllowOverride All\n\
    Require all granted\n\
</Directory>\n' > /etc/apache2/conf-available/backend-htaccess.conf \
    && a2enconf backend-htaccess

WORKDIR /var/www/html/backend
