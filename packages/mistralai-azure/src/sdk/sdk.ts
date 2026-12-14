import { SDKOptions } from "../lib/config.js";
import { ClientSDK } from "../lib/sdks.js";
import { Chat } from "./chat.js";
import { Ocr } from "./ocr.js";

export type AzureOptions = {
    /** Your AzureAI Endpoint for more information see https://docs.mistral.ai/deployment/cloud/azure/ */
    endpoint: string;
    /** Your AzureAI API Key for more information see https://docs.mistral.ai/deployment/cloud/azure/ */
    apiKey: string;
};

export class MistralAzure extends ClientSDK {
    constructor(options: SDKOptions & AzureOptions) {
      options.serverURL = options.endpoint;
      if (!options.serverURL.endsWith("/")) {
        options.serverURL = `${options.serverURL}/`;
      }
      if (!options.serverURL.endsWith("v1/")) {
        options.serverURL = `${options.serverURL}v1/`;
      }
      super(options);
      this.#endpoint = options.endpoint;
    }

    readonly #endpoint: string;

    private _chat?: Chat;
    get chat(): Chat {
        return (this._chat ??= new Chat(this._options));
    }

    // OCR is served at <endpoint>/providers/mistral/azure/ocr, without the
    // v1/ the constructor appends for chat (the Python Azure client sends it
    // there too), so it is given the endpoint as the caller passed it.
    private _ocr?: Ocr;
    get ocr(): Ocr {
        return (this._ocr ??= new Ocr({
            ...this._options,
            serverURL: this.#endpoint,
        }));
    }
}
