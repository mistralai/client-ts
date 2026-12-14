import { SDK_METADATA } from '../lib/config.js';
import { BeforeRequestContext, BeforeRequestHook, Awaitable } from './types.js';


export class CustomUserAgentHook implements BeforeRequestHook {
    beforeRequest(_: BeforeRequestContext, request: Request): Awaitable<Request> {
        // lib/sdks.ts sets no user-agent in browsers and web workers (CORS):
        // leave it unset there rather than adding one.
        if (request.headers.has('user-agent')) {
            request.headers.set('user-agent', `mistral-azure-client-typescript/${SDK_METADATA.sdkVersion}`);
        }
        return request;
    }
}
