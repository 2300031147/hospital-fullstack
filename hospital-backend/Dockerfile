# ---------- Build stage ----------
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
# Cache deps to speed up rebuilds
RUN --mount=type=cache,target=/root/.m2 mvn -B -DskipTests dependency:go-offline

COPY src ./src
RUN --mount=type=cache,target=/root/.m2 mvn -B -DskipTests clean install package

# ---------- Run stage ----------
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

ENV JAVA_OPTS=""
EXPOSE 8081
ENV DB_HOST=db
ENV DB_PORT=3306

# wait-for-db.sh: wait until the database is accepting TCP connections
RUN apk add --no-cache netcat-openbsd

RUN printf '#!/bin/sh\n\nset -e\nHOST="%s"\nPORT="%s"\n\nuntil nc -z $HOST $PORT; do\n  echo "Waiting for database $HOST:$PORT..."\n  sleep 1\ndone\n\nexec java $JAVA_OPTS -jar app.jar\n' "$DB_HOST" "$DB_PORT" > /wait-for-db.sh

RUN chmod +x /wait-for-db.sh

ENTRYPOINT ["sh","/wait-for-db.sh"]
