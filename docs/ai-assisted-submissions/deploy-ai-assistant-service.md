---
title: Deploy and connect the AI assistant service
sidebar_label: Deploy the AI assistant service
sidebar_position: 10
description: Run the AI assistant service on a self-hosted formsflow.ai installation, connect the web app to it, and set its limits.
actions: [ai-submissions.configure-service]
---

# Deploy and connect the AI assistant service

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

On a self-hosted formsflow.ai installation, the AI assistant runs as its own service, with its own database and file storage. When you're done, the web app reaches the service, and organization administrators and form designers can turn the assistant on. You decide where uploaded documents are stored, which limits apply, and who can reach the service.

On SaaS, this is done for you. Continue with [Turn on AI assistance for your organization](./turn-on-ai-for-your-organization.md).

## Before you start

- Permission: server access to your installation. This is infrastructure access, not a formsflow role.
- Edition: Go, Professional or Enterprise.
- Deployment: self-hosted. These steps use the Docker Compose `.env` file. On other deployments, set the same variables on the matching containers.
- A PostgreSQL database with the pgvector extension, for the AI assistant service only. The Docker Compose file includes one.
- An AWS S3 bucket for the documents designers upload. The service works with AWS S3 only: there's no endpoint setting, so MinIO and other S3-compatible stores don't work.
- AWS credentials that can read and write the bucket: either an IAM role on the host (an EC2 instance profile or an EKS role), or an access key.
- An OpenAI API key.

## Know where the data goes

The service calls OpenAI through litellm, configured in `llm_provider_config.yaml`. Read this before you start the service, because data leaves your installation as soon as a form's assistant is in use.

- Answers come from the `gpt-5-mini` model. With each question, the service sends the question, the recent conversation, the form's field definitions, and the passages from the form's context text and documents that best match the question.
- Search uses the `text-embedding-3-small` model. The service sends the form's context text, the text of each uploaded document, and each question submitters ask, so it can find the passages that match.

Uploaded documents are stored in your S3 bucket. The service keeps its own data, including the document indexes, in its PostgreSQL database. Submitters' conversations are stored on your installation, not in their browsers.

## Run the AI assistant service

:::warning
Once the service runs and a form's assistant is turned on, submitters' questions and your forms' context are sent to OpenAI, as described above.
:::

1. In your Docker Compose `.env` file, set `OPENAI_API_KEY` to your OpenAI API key.
2. Set `AI_ASSISTANT_S3_BUCKET` and `AI_ASSISTANT_S3_REGION` to your bucket and its region. Keep the bucket private.
3. Give the service S3 credentials. On AWS, use the host's IAM role. On a Docker host outside AWS, add `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` to the `forms-flow-ai-assistant` service's environment. The Compose file doesn't pass them for you, and without them uploads fail.
4. Check the service's database. The Compose file runs one for it, `forms-flow-ai-assistant-db`, with the pgvector extension. On other deployments, give the service its own PostgreSQL database with pgvector.
5. Start the `forms-flow-ai-assistant` service. It listens on port 5007.
6. Send `GET /healthz` to the service. A successful response means it's running and can reach its database.

## Connect the web app

1. In the `.env` file, set `SUBMISSION_AI_ASSISTANT_ENABLED=true`.
2. Set `AI_ASSISTANT_URL` to the address browsers use to reach the service:
   - directly: `http://your-host:5007`
   - through nginx: `https://your-web-host/aiapi`
3. If you configure the web app's root-config container directly, set the same values there as `REACT_APP_SUBMISSION_AI_ASSISTANT_ENABLED` and `REACT_APP_AI_ASSISTANT_URL`.
4. Set `FORMSFLOW_API_CORS_ORIGINS` to the web app's origin, for example `https://your-web-host`. This one setting covers the AI assistant, the web API and the documents API.
5. Restart the web app and the AI assistant service so they pick up the new values.

## Serve the assistant through nginx

Serving the assistant at `/aiapi/` on your web host puts it behind the same host name and TLS certificate as the web app. The sample nginx configuration includes this route. If you write your own, match its settings:

1. Route `/aiapi/` to the AI assistant service on port 5007.
2. Set `proxy_buffering off`. Answers are streamed, and with buffering on, nginx holds each answer until it's complete.
3. Set `proxy_read_timeout 300s`. With nginx's default of 60 seconds, long answers are cut off.
4. Set `client_max_body_size 12M`. If you raise `AI_ASSISTANT_MAX_FILE_SIZE_MB` above about 11, raise this too, or larger uploads are refused.
5. Firewall port 5007 if it shouldn't be reachable directly. Docker Compose still publishes the port when you go through nginx.

## Change the limits

Set these in the `.env` file. Each has a default, and you only need to set the ones you want to change.

| Setting | Default | What it limits |
| --- | --- | --- |
| `AI_ASSISTANT_MAX_FILE_SIZE_MB` | 10 | Size of each uploaded document, in MB |
| `AI_ASSISTANT_MAX_SOURCE_TOKENS` | 50000 | Text in one document, in tokens (about 35,000 words). Longer documents are rejected. |
| `AI_ASSISTANT_MAX_CONTEXT_CHARS` | 20000 | Characters in a form's context text |
| `AI_ASSISTANT_MAX_MESSAGE_CHARS` | 4000 | Characters in one question |
| `AI_ASSISTANT_MAX_HISTORY_TOKENS` | 3000 | Conversation history sent with each question, in tokens. The last 5 questions and answers are used, up to this limit. |
| `AI_PRIVACY_NOTICE_LEN` | 300 | Characters an administrator can enter in the organization's Privacy Notice field |

Raising `AI_PRIVACY_NOTICE_LEN` above 300 lets administrators enter a longer notice, but the assistant shows submitters only the first 300 characters.

## Check that it worked

1. `GET /healthz` on the service succeeds, directly or through `/aiapi/healthz`.
2. In formsflow, open any form in **Build › Forms** and select **Form › Context**.
3. You see the switch **AI form submissions assistance is OFF for this form**.

On a multi-tenant installation, the tab instead says "AI forms submission assistance is not available for your organization. Please contact your Admin to request access." until an organization administrator turns AI assistance on. That's expected: continue with the next step.

If document uploads fail with "Upload error", check the S3 bucket, region and credentials first.

## Things to know

- On a single-tenant installation, AI assistance is treated as always on for the organization. The **AI Permissions** section still appears under **Manage › Organization**, but saving it fails with "Update failed!". Submitters see the assistant's built-in privacy text, because the organization's Privacy Notice can't be set.
- On a multi-tenant installation, each organization turns AI assistance on for itself.
- The **AI Permissions** section appears only when `SUBMISSION_AI_ASSISTANT_ENABLED` is set to `true`.

## Next step

[Turn on AI assistance for your organization](./turn-on-ai-for-your-organization.md)
