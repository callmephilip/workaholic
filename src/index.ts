/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import { TypedEventEmitter } from './typed-event-emitter';

interface MyInternalEvent {
	foo: [Event];
	[key: string]: unknown[];
}

// testing custom event emitter + emit method override
class MyServer extends TypedEventEmitter<MyInternalEvent> {
	emit<K extends keyof MyInternalEvent>(event: K, data: MyInternalEvent[K][0], target?: string): boolean {
		return super.emit(event, data);
	}
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		return new Promise((resolve) => {
			const server = new MyServer();
			server.on('foo', (event) => {
				resolve(new Response(`Received event with type: ${event.type}`));
			});

			server.emit('foo', new Event('custom'));
		});
	},
} satisfies ExportedHandler<Env>;
