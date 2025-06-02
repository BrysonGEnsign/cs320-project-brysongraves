const awsConfig = {
    Storage: {
        S3: {
            bucket: 'cs320projectbrysongrastarphoto2a3fd-dev',
            region: 'us-west-1'
        }
    },
    API: {
        REST: {
            PhotoAPI: {
                endpoint: 'https://nqmqym1t65.execute-api.us-west-1.amazonaws.com/dev',
                region: 'us-west-1'
            }
        }
    }
};

export default awsConfig;