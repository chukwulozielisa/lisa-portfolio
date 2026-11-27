# Use the official Nginx image
FROM nginx:alpine

# Remove the default Nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy our portfolio files into Nginx
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

