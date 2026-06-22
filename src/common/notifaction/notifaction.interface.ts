export interface INotifactionProvder {
  send(token: string, data: { title: string; body: string }): Promise<void>;
  sendAll(
    token: string[],
    data: { title: string; body: string },
  ): Promise<void>;
}
