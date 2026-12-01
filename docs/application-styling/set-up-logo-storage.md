---
title: Set up logo storage (self-hosted)
sidebar_label: Set up logo storage (self-hosted)
sidebar_position: 20
description: Connect a self-hosted formsflow.ai installation to an S3 bucket so administrators can upload your organization's logo in Manage › Appearance.
actions: [app-styling.configure-logo-storage]
---

# Set up logo storage (self-hosted)

On a self-hosted formsflow.ai installation, logo upload stays off until the formsflow API can store logos in a bucket you control. You connect the API to an Amazon S3 bucket, or an S3-compatible store, and a public address that serves the files. When you're done, administrators can upload your organization's logo in **Manage › Appearance**, and the logo files stay in storage you own.

The display name and button shape work without logo storage. Only the logo needs it.

## Before you start

- Access: server access to your installation and its deployment configuration.
- Deployment: self-hosted. Edition: Go, Professional or Enterprise.
- A bucket in Amazon S3 or an S3-compatible store.
- A public base URL that maps to the bucket root and allows anonymous read, for example a CloudFront distribution in front of a private bucket. People's browsers load the logo from this address.
- Credentials the API can use to write to the bucket:
  - On AWS: use the host's role (an instance profile, IRSA or EKS Pod Identity). This is the recommended setup. The API picks up credentials through the standard AWS credential chain.
  - On an S3-compatible store: an access key ID and secret access key.
- Permissions for those credentials: `s3:PutObject` and `s3:DeleteObject` on `your-bucket/*/logo-*`.

## How logos are stored

- One bucket holds the logos for every tenant, in a folder per tenant. A single-tenant installation uses the folder `default`.
- Each upload is saved under a new name: `logo-` followed by a random string and the file's extension (`.png`, `.jpg` or `.gif`). The previous logo is deleted. Because the name changes, files can be cached for a year without anyone seeing an old logo.
- Browsers load the logo from `ASSETS_S3_PUBLIC_BASE_URL`, so anyone with the file's address can view it.

## Set the logo storage variables

Set these environment variables on the formsflow API. Both required variables are empty by default, and logo upload stays off unless both are set. If only `ASSETS_S3_BUCKET` is set, the API logs that logo upload is disabled.

| Variable | Required | What it's for |
| --- | --- | --- |
| `ASSETS_S3_BUCKET` | Yes | The bucket name. |
| `ASSETS_S3_PUBLIC_BASE_URL` | Yes | The public address that serves the bucket root, for example `https://logos.example.com`. |
| `ASSETS_S3_REGION` | No | The bucket's region. The Enterprise deployment files set `us-east-1` by default. |
| `ASSETS_S3_ENDPOINT_URL` | Only for an S3-compatible store | The store's endpoint. Setting it switches the API to path-style addressing. |

### On Docker Compose

1. In the `.env` file your compose file reads, set the variables:

   ```bash
   ASSETS_S3_BUCKET=formsflow-assets
   ASSETS_S3_REGION=us-east-1
   ASSETS_S3_PUBLIC_BASE_URL=https://logos.example.com
   ```

2. Make sure the API service passes the variables to the container. The Enterprise deployment files already list them. The open-source deployment repository's compose file lists the API's environment one variable at a time and doesn't include them, so add them to the `environment` section of the `forms-flow-webapi` service:

   ```yaml
   forms-flow-webapi:
     environment:
       ASSETS_S3_BUCKET: ${ASSETS_S3_BUCKET:-}
       ASSETS_S3_REGION: ${ASSETS_S3_REGION:-us-east-1}
       ASSETS_S3_ENDPOINT_URL: ${ASSETS_S3_ENDPOINT_URL:-}
       ASSETS_S3_PUBLIC_BASE_URL: ${ASSETS_S3_PUBLIC_BASE_URL:-}
   ```

3. If you use an S3-compatible store, also set `ASSETS_S3_ENDPOINT_URL`, and add `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` to the same `environment` section. Neither compose file passes these two through today.
4. Recreate the API container so it picks up the changes:

   ```bash
   docker compose up -d
   ```

### On other deployments

Set the same variables on the formsflow API's container or process, then restart it.

## Check that it worked

1. Sign in as a user with **Manage › App styling** and go to **Manage › Appearance**.
2. Under **Logo**, choose a JPEG, PNG or GIF image.
3. Select **Update**.
4. Expand the sidebar.

When storage works, the toast "Appearance updated successfully" shows and the sidebar shows the uploaded logo.

## If it doesn't work

Each mistake shows up at a different point:

- Choosing a file shows "Error: Storage is not configured". The API doesn't have both `ASSETS_S3_BUCKET` and `ASSETS_S3_PUBLIC_BASE_URL`. If it has only the bucket, its log says logo upload is disabled. Check that both variables are set and that the compose file passes both through, then recreate the container.
- **Update** shows "Error: Appearance could not be saved. Your previous settings are unchanged." Most likely the API can't write to the bucket. Check the bucket name, the region and the role or keys, including the `s3:PutObject` permission. A wrong bucket or role shows up only at this point. The same message shows for other save failures too. When the logo couldn't be stored, the API's log records the storage error.
- **Update** succeeds but the sidebar still shows the formsflow.ai logo. The browser can't load the image, and there's no error message. Check that `ASSETS_S3_PUBLIC_BASE_URL` maps to the bucket root and allows anonymous read. Also check that your installation's custom theme doesn't hide logos: see [Add or remove your organization's logo](./add-or-remove-your-logo.md#if-your-logo-doesnt-show-in-the-sidebar).

## Next step

[Add or remove your organization's logo](./add-or-remove-your-logo.md)
