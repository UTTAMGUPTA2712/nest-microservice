type configType = {
    username: string;
    password: string;
    appName: string;
    fanoutExchange: string;
    heartbeatInterval: number;
    dsn: string;
    directExchange: string;
    primaryQueue: string;
    retryQueue: string;
    retryBindingKey: string;
    errorBindingKey: string;
    delayedRetriesNumber: string;
    immediateRetriesNumber: string;
    retryQueueMessageTtl: string;
    consumeMessageLimit: string;
    dispatchMessageLimit: string;
};

type RabbitMQPublishMessage = {
    exchange: string;
    bindingKey: string;
    content: string;
    properties: any;
}