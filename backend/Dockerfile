# Stage 1: Build the Spring Boot application
FROM openjdk:17-jdk-slim as builder

# Set the working directory inside the container
WORKDIR /app

# Step 1: Copy only the pom.xml (or build.gradle) first
# This  allows Maven/Gradle to download dependencies (which change less frequently)
# in a separate Docker layer, leveraging Docker's build cache.
COPY pom.xml .

# If you have a multi-module project or custom Maven settings, copy them here
# COPY .mvn .mvn
# COPY settings.xml /root/.m2/

# Step 2: Download dependencies based on pom.xml
# For Maven: Install project dependencies. If dependencies are downloaded successfully
# at this stage, it means the network and pom.xml are fine for dependencies.
# The `dependency:go-offline` goal will download all dependencies for your project.
RUN apt-get update && apt-get install -y maven && mvn dependency:go-offline

# Step 3: Copy the rest of the application source code
# This layer will only be invalidated when source code changes, not dependencies.
COPY src ./src

# Build the application
# For Maven:
RUN mvn clean package -DskipTests

# Stage 2: Create the final image
FROM openjdk:17-jdk-slim

# Set the working directory
WORKDIR /app

# Copy the built JAR from the builder stage
# For Maven:
COPY --from=builder /app/target/*.jar app.jar
# For Gradle (uncomment these if using Gradle):
# COPY --from=builder /app/build/libs/*.jar app.jar

# Expose the port Spring Boot listens on
EXPOSE 8080

# Run the Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]