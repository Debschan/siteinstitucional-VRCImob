import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Site majoritariamente estático: não é necessário cache incremental (ISR) por enquanto.
export default defineCloudflareConfig();
