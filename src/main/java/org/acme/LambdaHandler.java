package org.acme;
// Yeah this is just an artifact of me trying to fix stuff. Im actually pretty confident it does nothing but my code mostly works right now so it stays
import io.quarkus.amazon.lambda.runtime.QuarkusStreamHandler;

/**
 * Lambda entry point for AWS API Gateway integration.
 * This class connects AWS Lambda to your Quarkus app using Amazon Lambda HTTP support.
 */
public class LambdaHandler extends QuarkusStreamHandler {
    // No need to override anything — Quarkus handles routing automatically
}
