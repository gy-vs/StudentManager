# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install && npm cache clean --force

COPY . .

RUN npm run build

# Stage 2: Production
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

RUN echo '#!/bin/sh' > /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo ""' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "========================================"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "   Startup Success - Frontend Ready"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "========================================"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo ""' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "  学生管理系统前端服务已启动"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo ""' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "  Frontend URL:  http://localhost:9080"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo ""' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo "========================================"' >> /docker-entrypoint.d/99-startup-message.sh && \
    echo 'echo ""' >> /docker-entrypoint.d/99-startup-message.sh && \
    chmod +x /docker-entrypoint.d/99-startup-message.sh

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80 || exit 1

CMD ["nginx", "-g", "daemon off;"]
