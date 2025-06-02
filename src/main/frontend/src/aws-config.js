const awsConfig = {
    Auth: {
        Cognito: {
            region: "us-west-1",
            userPoolId: "us-west-1_uTYn0y2Sw",
            userPoolClientId: "767o6v2f0f5hi63553gnd39vc",
            identityPoolId: "us-west-1:d08b6057-9584-457c-a20e-58e9e223edbb"
        }
    },
    Storage: {
        S3: {
            bucket: "cs320projectbrysongrastarphoto2a3fd-dev",
            region: "us-west-1"
        }
    },
    API: {
        REST: {
            PhotoAPI: {
                endpoint: "https://nqmqym1t65.execute-api.us-west-1.amazonaws.com/dev",
                region: "us-west-1"
            }
        }
    }
};

export default awsConfig;