CREATE TABLE `items` (
	`id` text PRIMARY KEY NOT NULL,
	`page_id` text NOT NULL,
	`position` integer NOT NULL,
	`kind` text NOT NULL,
	`title` text NOT NULL,
	`subtitle` text DEFAULT '' NOT NULL,
	`image_url` text,
	`preview_url` text,
	`source` text,
	`external_id` text,
	`comment` text DEFAULT '' NOT NULL,
	`person_display` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`page_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `items_page_idx` ON `items` (`page_id`,`position`);--> statement-breakpoint
CREATE INDEX `items_external_idx` ON `items` (`source`,`external_id`);--> statement-breakpoint
CREATE TABLE `pages` (
	`id` text PRIMARY KEY NOT NULL,
	`topic_id` text NOT NULL,
	`title` text NOT NULL,
	`display_name` text NOT NULL,
	`theme` text DEFAULT 'magazine' NOT NULL,
	`palette` text,
	`visibility` text DEFAULT 'private' NOT NULL,
	`edit_key_hash` text NOT NULL,
	`user_id` text,
	`referrer_page_id` text,
	`published_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `pages_topic_idx` ON `pages` (`topic_id`);--> statement-breakpoint
CREATE TABLE `topics` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`prompt` text NOT NULL,
	`item_kind` text NOT NULL,
	`hashtag` text NOT NULL,
	`is_official` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
