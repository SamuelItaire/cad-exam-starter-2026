import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    // Body = the failed invocation record sent by lambdaA's onFailure destination
    const invocationRecord = JSON.parse(record.body);
    const snsRecord = invocationRecord.requestPayload.Records[0].Sns;
    const failedEvent = JSON.parse(snsRecord.Message);
    const errorMessage = invocationRecord.responsePayload?.errorMessage;
    console.log("Invalid add event message: ", JSON.stringify(failedEvent));
    console.log("Attributes: ", JSON.stringify(snsRecord.MessageAttributes));
    console.log("Reason: ", errorMessage);
  }
};