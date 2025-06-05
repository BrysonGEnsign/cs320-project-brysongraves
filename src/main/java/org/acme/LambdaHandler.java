package org.acme;

import io.quarkus.amazon.lambda.runtime.QuarkusStreamHandler;

/**
 * Lambda entry point for AWS API Gateway integration.
 * This class connects AWS Lambda to your Quarkus app using Amazon Lambda HTTP support.
 */
public class LambdaHandler extends QuarkusStreamHandler {
    // No need to override anything — Quarkus handles routing automatically
}
