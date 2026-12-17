import { expect, TestInfo } from '@playwright/test';

export class ApiResponseUtil {
  static expectStatus(actualStatus: number, expectedStatus: number): void {
    expect(actualStatus).toBe(expectedStatus);
  }

  static expectField(actualValue: unknown, expectedValue: unknown): void {
    expect(actualValue).toBe(expectedValue);
  }

  static expectArray(actualValue: unknown): void {
    expect(Array.isArray(actualValue)).toBe(true);
  }

  static expectArrayContains(
    actualArray: unknown[],
    expectedValue: unknown,
  ): void {
    expect(actualArray).toContainEqual(expectedValue);
  }

  static async attachResponse(
    testInfo: TestInfo,
    attachmentName: string,
    responseBody: unknown,
  ): Promise<void> {
    await testInfo.attach(attachmentName, {
      body: JSON.stringify(responseBody, null, 2),
      contentType: 'application/json',
    });
  }
}
