export const mockData = {
  // Platform definitions
  platforms: [
    { id: 'instagram', name: 'Instagram'},
    { id: 'facebook', name: 'Facebook' },
    { id: 'linkedin', name: 'LinkedIn' },
    { id: 'twitter', name: 'Twitter/X' },
    { id: 'youtube', name: 'YouTube' },
    { id: 'tiktok', name: 'TikTok' },
    { id: 'email', name: 'Email' },
    { id: 'whatsapp', name: 'WhatsApp' }
  ],

  // Actions available per platform
  actions: {
    instagram: [
      { id: 'post', name: 'Create Post', description: 'Create a new Instagram post' },
      { id: 'story', name: 'Create Story', description: 'Create an Instagram story' },
      { id: 'scrape_profile', name: 'Scrape Profile', description: 'Extract profile information' },
      { id: 'send_dm', name: 'Send Direct Message', description: 'Send a direct message' },
      { id: 'follow_user', name: 'Follow User', description: 'Follow a specific user' }
    ],
    facebook: [
      { id: 'post', name: 'Create Post', description: 'Create a Facebook post' },
      { id: 'share_link', name: 'Share Link', description: 'Share a link with description' },
      { id: 'send_message', name: 'Send Message', description: 'Send a message to user/page' },
      { id: 'scrape_page', name: 'Scrape Page', description: 'Extract page information' }
    ],
    linkedin: [
      { id: 'post', name: 'Create Post', description: 'Create a LinkedIn post' },
      { id: 'send_connection', name: 'Send Connection Request', description: 'Send connection request' },
      { id: 'send_message', name: 'Send Message', description: 'Send a direct message' },
      { id: 'scrape_profile', name: 'Scrape Profile', description: 'Extract profile data' },
      { id: 'job_search', name: 'Search Jobs', description: 'Search for job listings' }
    ],
    twitter: [
      { id: 'tweet', name: 'Create Tweet', description: 'Post a new tweet' },
      { id: 'reply', name: 'Reply to Tweet', description: 'Reply to a specific tweet' },
      { id: 'send_dm', name: 'Send Direct Message', description: 'Send a direct message' },
      { id: 'follow_user', name: 'Follow User', description: 'Follow a user' },
      { id: 'scrape_tweets', name: 'Scrape Tweets', description: 'Extract tweets from user/hashtag' }
    ],
    youtube: [
      { id: 'upload_video', name: 'Upload Video', description: 'Upload a video with metadata' },
      { id: 'comment', name: 'Add Comment', description: 'Comment on a video' },
      { id: 'subscribe', name: 'Subscribe to Channel', description: 'Subscribe to a channel' },
      { id: 'scrape_channel', name: 'Scrape Channel', description: 'Extract channel information' }
    ],
    tiktok: [
      { id: 'upload_video', name: 'Upload Video', description: 'Upload a TikTok video' },
      { id: 'comment', name: 'Add Comment', description: 'Comment on a video' },
      { id: 'follow_user', name: 'Follow User', description: 'Follow a user' },
      { id: 'scrape_profile', name: 'Scrape Profile', description: 'Extract profile data' }
    ],
    email: [
      { id: 'send_email', name: 'Send Email', description: 'Send an email message' },
      { id: 'send_bulk_email', name: 'Send Bulk Email', description: 'Send email to multiple recipients' },
      { id: 'reply_email', name: 'Reply to Email', description: 'Reply to an existing email' }
    ],
    whatsapp: [
      { id: 'send_message', name: 'Send Message', description: 'Send a WhatsApp message' },
      { id: 'send_media', name: 'Send Media', description: 'Send image/video/document' },
      { id: 'create_group', name: 'Create Group', description: 'Create a WhatsApp group' }
    ]
  },

  // Variable definitions for each action
  variables: {
    // Instagram actions
    'instagram.post': [
      { name: 'content', label: 'Post Content', type: 'textarea', required: true, placeholder: 'What do you want to post?' },
      { name: 'image_path', label: 'Image Path (optional)', type: 'text', required: false, placeholder: '/path/to/image.jpg' },
      { name: 'hashtags', label: 'Hashtags', type: 'text', required: false, placeholder: '#example #hashtag' }
    ],
    'instagram.story': [
      { name: 'content', label: 'Story Content', type: 'textarea', required: true, placeholder: 'Story text or description' },
      { name: 'media_path', label: 'Media Path', type: 'text', required: true, placeholder: '/path/to/media.jpg' },
      { name: 'duration', label: 'Duration (seconds)', type: 'number', required: false, placeholder: '15' }
    ],
    'instagram.scrape_profile': [
      { name: 'username', label: 'Username', type: 'text', required: true, placeholder: '@username' },
      { name: 'data_points', label: 'Data to Extract', type: 'select', required: true, options: ['followers', 'following', 'posts', 'bio', 'all'] }
    ],
    'instagram.send_dm': [
      { name: 'recipient', label: 'Recipient Username', type: 'text', required: true, placeholder: '@username' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message here...' }
    ],
    'instagram.follow_user': [
      { name: 'username', label: 'Username to Follow', type: 'text', required: true, placeholder: '@username' }
    ],

    // Facebook actions
    'facebook.post': [
      { name: 'content', label: 'Post Content', type: 'textarea', required: true, placeholder: 'What\'s on your mind?' },
      { name: 'privacy', label: 'Privacy Setting', type: 'select', required: true, options: ['public', 'friends', 'only_me'] },
      { name: 'image_path', label: 'Image Path (optional)', type: 'text', required: false, placeholder: '/path/to/image.jpg' }
    ],
    'facebook.share_link': [
      { name: 'url', label: 'Link URL', type: 'text', required: true, placeholder: 'https://example.com' },
      { name: 'description', label: 'Description', type: 'textarea', required: false, placeholder: 'Add a description...' }
    ],
    'facebook.send_message': [
      { name: 'recipient', label: 'Recipient', type: 'text', required: true, placeholder: 'Name or page handle' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message...' }
    ],
    'facebook.scrape_page': [
      { name: 'page_url', label: 'Page URL', type: 'text', required: true, placeholder: 'https://facebook.com/pagename' },
      { name: 'data_points', label: 'Data to Extract', type: 'select', required: true, options: ['posts', 'info', 'reviews', 'all'] }
    ],

    // LinkedIn actions
    'linkedin.post': [
      { name: 'content', label: 'Post Content', type: 'textarea', required: true, placeholder: 'Share your professional thoughts...' },
      { name: 'visibility', label: 'Visibility', type: 'select', required: true, options: ['public', 'connections', 'followers'] }
    ],
    'linkedin.send_connection': [
      { name: 'profile_url', label: 'Profile URL', type: 'text', required: true, placeholder: 'https://linkedin.com/in/username' },
      { name: 'message', label: 'Personal Message', type: 'textarea', required: false, placeholder: 'Optional personal note...' }
    ],
    'linkedin.send_message': [
      { name: 'recipient', label: 'Recipient Name', type: 'text', required: true, placeholder: 'Full name or profile URL' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message...' }
    ],
    'linkedin.scrape_profile': [
      { name: 'profile_url', label: 'Profile URL', type: 'text', required: true, placeholder: 'https://linkedin.com/in/username' },
      { name: 'data_points', label: 'Data to Extract', type: 'select', required: true, options: ['experience', 'education', 'skills', 'connections', 'all'] }
    ],
    'linkedin.job_search': [
      { name: 'keywords', label: 'Job Keywords', type: 'text', required: true, placeholder: 'e.g., "Software Engineer"' },
      { name: 'location', label: 'Location', type: 'text', required: false, placeholder: 'e.g., "San Francisco, CA"' },
      { name: 'experience_level', label: 'Experience Level', type: 'select', required: false, options: ['entry', 'mid', 'senior', 'executive'] }
    ],

    // Twitter actions
    'twitter.tweet': [
      { name: 'content', label: 'Tweet Content', type: 'textarea', required: true, placeholder: 'What\'s happening?' },
      { name: 'reply_to', label: 'Reply to Tweet ID (optional)', type: 'text', required: false, placeholder: 'Tweet ID' }
    ],
    'twitter.reply': [
      { name: 'tweet_id', label: 'Tweet ID to Reply', type: 'text', required: true, placeholder: 'Tweet ID or URL' },
      { name: 'reply_content', label: 'Reply Content', type: 'textarea', required: true, placeholder: 'Your reply...' }
    ],
    'twitter.send_dm': [
      { name: 'recipient', label: 'Recipient Username', type: 'text', required: true, placeholder: '@username' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message...' }
    ],
    'twitter.follow_user': [
      { name: 'username', label: 'Username to Follow', type: 'text', required: true, placeholder: '@username' }
    ],
    'twitter.scrape_tweets': [
      { name: 'target', label: 'Target', type: 'text', required: true, placeholder: '@username or #hashtag' },
      { name: 'count', label: 'Number of Tweets', type: 'number', required: false, placeholder: '10' }
    ],

    // Email actions
    'email.send_email': [
      { name: 'recipient', label: 'Recipient Email', type: 'email', required: true, placeholder: 'recipient@example.com' },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'Email subject' },
      { name: 'body', label: 'Email Body', type: 'textarea', required: true, placeholder: 'Your email content...' },
      { name: 'cc', label: 'CC (optional)', type: 'text', required: false, placeholder: 'cc@example.com' }
    ],
    'email.send_bulk_email': [
      { name: 'recipients', label: 'Recipients (comma-separated)', type: 'textarea', required: true, placeholder: 'email1@example.com, email2@example.com' },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'Email subject' },
      { name: 'body', label: 'Email Body', type: 'textarea', required: true, placeholder: 'Your email content...' }
    ],
    'email.reply_email': [
      { name: 'original_email_id', label: 'Original Email ID', type: 'text', required: true, placeholder: 'Email ID to reply to' },
      { name: 'reply_body', label: 'Reply Content', type: 'textarea', required: true, placeholder: 'Your reply...' }
    ],

    // WhatsApp actions
    'whatsapp.send_message': [
      { name: 'phone_number', label: 'Phone Number', type: 'tel', required: true, placeholder: '+1234567890' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message...' }
    ],
    'whatsapp.send_media': [
      { name: 'phone_number', label: 'Phone Number', type: 'tel', required: true, placeholder: '+1234567890' },
      { name: 'media_path', label: 'Media Path', type: 'text', required: true, placeholder: '/path/to/media.jpg' },
      { name: 'caption', label: 'Caption (optional)', type: 'text', required: false, placeholder: 'Media caption...' }
    ],
    'whatsapp.create_group': [
      { name: 'group_name', label: 'Group Name', type: 'text', required: true, placeholder: 'My Group' },
      { name: 'participants', label: 'Participants (comma-separated)', type: 'textarea', required: true, placeholder: '+1234567890, +0987654321' }
    ]
  },

  // Prompt templates for each platform+action
  templates: {
    'instagram.post': 'Create a new Instagram post with the following content: "{content}"{image_path ? ` and image from ${image_path}` : ""}{hashtags ? ` using hashtags: ${hashtags}` : ""}',
    'instagram.story': 'Create an Instagram story with content: "{content}" using media from {media_path}{duration ? ` for ${duration} seconds` : ""}',
    'instagram.scrape_profile': 'Extract {data_points} data from Instagram profile: {username}',
    'instagram.send_dm': 'Send a direct message to {recipient} on Instagram with the message: "{message}"',
    'instagram.follow_user': 'Follow the Instagram user: {username}',

    'facebook.post': 'Create a Facebook post with content: "{content}" and privacy setting: {privacy}{image_path ? ` including image from ${image_path}` : ""}',
    'facebook.share_link': 'Share the link {url} on Facebook{description ? ` with description: "${description}"` : ""}',
    'facebook.send_message': 'Send a Facebook message to {recipient}: "{message}"',
    'facebook.scrape_page': 'Extract {data_points} data from Facebook page: {page_url}',

    'linkedin.post': 'Create a LinkedIn post with content: "{content}" and visibility: {visibility}',
    'linkedin.send_connection': 'Send a LinkedIn connection request to {profile_url}{message ? ` with personal message: "${message}"` : ""}',
    'linkedin.send_message': 'Send a LinkedIn message to {recipient}: "{message}"',
    'linkedin.scrape_profile': 'Extract {data_points} data from LinkedIn profile: {profile_url}',
    'linkedin.job_search': 'Search LinkedIn jobs for "{keywords}"{location ? ` in ${location}` : ""}{experience_level ? ` at ${experience_level} level` : ""}',

    'twitter.tweet': 'Create a new tweet with content: "{content}"{reply_to ? ` as a reply to tweet ${reply_to}` : ""}',
    'twitter.reply': 'Reply to tweet {tweet_id} with: "{reply_content}"',
    'twitter.send_dm': 'Send a direct message to {recipient} on Twitter: "{message}"',
    'twitter.follow_user': 'Follow the Twitter user: {username}',
    'twitter.scrape_tweets': 'Extract{count ? ` ${count}` : ""} tweets from {target}',

    'email.send_email': 'Send an email to {recipient} with subject "{subject}" and body: "{body}"{cc ? ` with CC to ${cc}` : ""}',
    'email.send_bulk_email': 'Send bulk email to recipients: {recipients} with subject "{subject}" and body: "{body}"',
    'email.reply_email': 'Reply to email {original_email_id} with: "{reply_body}"',

    'whatsapp.send_message': 'Send WhatsApp message to {phone_number}: "{message}"',
    'whatsapp.send_media': 'Send media from {media_path} to {phone_number} on WhatsApp{caption ? ` with caption: "${caption}"` : ""}',
    'whatsapp.create_group': 'Create WhatsApp group "{group_name}" with participants: {participants}'
  }
}

// Helper functions for working with mock data
export const getActionsForPlatform = (platformId) => {
  return mockData.actions[platformId] || []
}

export const getVariablesForAction = (platformId, actionId) => {
  const key = `${platformId}.${actionId}`
  return mockData.variables[key] || []
}

export const getTemplateForAction = (platformId, actionId) => {
  const key = `${platformId}.${actionId}`
  return mockData.templates[key] || null
}

export const generatePrompt = (platformId, actionId, userVariables) => {
  const template = getTemplateForAction(platformId, actionId)
  if (!template) {
    throw new Error(`Template not found for ${platformId}.${actionId}`)
  }

  // Simple template replacement - replace {variable} with userVariables.variable
  let prompt = template
  
  // Replace simple placeholders
  Object.keys(userVariables).forEach(key => {
    const regex = new RegExp(`{${key}}`, 'g')
    prompt = prompt.replace(regex, userVariables[key] || '')
  })
  
  // Handle conditional placeholders (basic implementation)
  prompt = prompt.replace(/\{[^}]*\?\s*`[^`]*`\s*:\s*"[^"]*"\}/g, (match) => {
    return ''
  })
  
  return prompt.trim()
}

export const validateVariables = (platformId, actionId, userVariables) => {
  const requiredVariables = getVariablesForAction(platformId, actionId)
  const errors = []
  
  requiredVariables.forEach(variable => {
    if (variable.required && (!userVariables[variable.name] || userVariables[variable.name].trim() === '')) {
      errors.push(`${variable.label} is required`)
    }
  })
  
  return errors
}
