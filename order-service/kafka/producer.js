const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['localhost:9092'] // docker kafka
});

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
  console.log('Kafka Producer connected');
};

const publishOrderCreated = async (order) => {
  await producer.send({
    topic: 'order_created',
    messages: [
      {
        key: order.orderId,
        value: JSON.stringify(order)
      }
    ]
  });
};

module.exports = {
  connectProducer,
  publishOrderCreated
};
