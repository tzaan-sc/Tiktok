# TikTok Clone - UI/UX Design Documentation

## Tổng Quan | Overview
Tài liệu này mô tả chi tiết giao diện người dùng (UI) và trải nghiệm người dùng (UX) cho ứng dụng TikTok clone.

---

## Design System | Hệ Thống Thiết Kế

### Color Palette | Bảng Màu Sắc

#### Primary Colors | Màu Chính
- **Brand Red (Màu thương hiệu chính)**
  - Light: `#FF4757`
  - Normal: `#FF2E43`
  - Dark: `#CC1C2E`
  - Usage: Like button, active states, accents

#### Neutral Colors | Màu Trung Tính
- **Background**
  - Primary: `#000000` (Black - for video feed)
  - Secondary: `#121212` (Dark gray - for screens)
  - Tertiary: `#1E1E1E` (Lighter gray - for cards)

- **Text**
  - Primary: `#FFFFFF` (White)
  - Secondary: `#A0A0A0` (Light gray)
  - Tertiary: `646464` (Medium gray)
  - Disabled: `3A3A3A` (Dark gray)

- **Borders/Dividers**
  - Light: `#2A2A2A`
  - Medium: `#333333`
  - Dark: `#3D3D3D`

#### Accent Colors | Màu Accent
- **Success**: `#00C853` (Green)
- **Warning**: `#FFAB00` (Amber)
- **Error**: `#FF3D00` (Red)
- **Info**: `#2979FF` (Blue)

### Typography | Phông Chữ

#### Font Family
- **Primary**: `SF Pro Display` (iOS) / `Roboto` (Android) / `Inter` (Web)
- **Secondary**: `SF Pro Text` (iOS) / `Roboto` (Android) / `Inter` (Web)
- **Monospace**: `SF Mono` / `Roboto Mono` / `Fira Code`

#### Font Sizes
- **Heading 1**: 32px / Bold (Screen titles)
- **Heading 2**: 24px / Semibold (Section titles)
- **Heading 3**: 20px / Semibold (Card titles)
- **Body Large**: 16px / Regular (Main content)
- **Body**: 14px / Regular (Secondary content)
- **Body Small**: 12px / Regular (Captions, labels)
- **Caption**: 11px / Regular (Metadata, timestamps)

#### Font Weights
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

### Spacing | Khoảng Cách

#### Scale
- **XS**: 4px
- **S**: 8px
- **M**: 16px
- **L**: 24px
- **XL**: 32px
- **XXL**: 48px

#### Usage
- **Padding**: M (16px) - standard padding
- **Margin**: M (16px) - standard margin
- **Gap**: S (8px) - between related elements
- **Section Spacing**: XL (32px) - between sections

### Border Radius | Bo Góc

- **XS**: 4px (Small elements)
- **S**: 8px (Buttons, cards)
- **M**: 12px (Input fields)
- **L**: 16px (Dialogs)
- **XL**: 24px (Bottom sheets)
- **Full**: 9999px (Pills, circular avatars)

### Shadows | Đổ Bóng

- **Light**: `0 2px 8px rgba(0, 0, 0, 0.1)`
- **Medium**: `0 4px 16px rgba(0, 0, 0, 0.2)`
- **Heavy**: `0 8px 32px rgba(0, 0, 0, 0.3)`
- **Elevated**: `0 12px 48px rgba(0, 0, 0, 0.4)`

### Icons | Biểu Tượng

#### Icon Libraries
- **Primary**: Custom SVG icons
- **Secondary**: Material Icons / Ionicons / Feather Icons

#### Icon Sizes
- **XS**: 16px
- **S**: 20px
- **M**: 24px (Standard)
- **L**: 32px
- **XL**: 48px

---

## Screens | Các Màn Hình

### 1. Splash Screen | Màn Hình Chào

**Description**: Màn hình khởi động khi mở ứng dụng

**Layout**:
- Background: Đen (`#000000`)
- Center: Logo TikTok clone (màu trắng)
- Bottom: "Loading..." hoặc spinner

**Elements**:
- Logo (64x64px)
- App name (optional)
- Loading indicator
- Version number (bottom corner)

**Transitions**:
- Fade in (0.3s)
- Auto-navigate after 2s or when data loaded

---

### 2. Onboarding Screens | Màn Hình Giới Thiệu

**Description**: Màn hình giới thiệu tính năng cho người dùng mới

**Layout**:
- Full-screen image/illustration
- Title at top
- Description below title
- Pagination dots at bottom
- "Get Started" / "Skip" buttons

**Screens** (3-4 screens):
1. **Watch Videos**: Video feed illustration
2. **Create Content**: Camera/upload illustration
3. **Connect**: Social features illustration
4. **Discover**: Search/discover illustration

**Elements**:
- Illustration (center, 60% height)
- Title (Heading 2, bold)
- Description (Body, secondary color)
- Pagination dots (3-4 dots)
- "Skip" button (top right, text only)
- "Next" / "Get Started" button (bottom, full width)

**Interactions**:
- Swipe to navigate
- Tap pagination dots
- Tap "Skip" to go to signup
- Tap "Get Started" to go to signup

---

### 3. Login Screen | Màn Hình Đăng Nhập

**Description**: Màn hình đăng nhập cho người dùng đã có tài khoản

**Layout**:
- Top: Logo + "Welcome back"
- Middle: Login form
- Bottom: "Don't have an account? Sign up"

**Elements**:
- Logo (48x48px, top center)
- Title: "Welcome back" (Heading 2)
- Subtitle: "Log in to continue" (Body, secondary)
- Input: Email/Phone (full width, M padding)
- Input: Password (full width, M padding, show/hide toggle)
- "Forgot password?" link (right align, body small)
- "Log in" button (full width, primary color)
- Divider: "OR" (with lines)
- Social login buttons (Google, Facebook, Apple)
- "Don't have an account? Sign up" (bottom center)

**Input Fields**:
- Label: Above input (body small, secondary)
- Placeholder: Gray text
- Border: 1px, light gray
- Focus border: Primary color
- Error state: Red border + error message
- Success state: Green border

**Buttons**:
- Primary: Filled, primary color, white text
- Secondary: Outlined, transparent border
- Social: Icon + "Continue with [Provider]"

**States**:
- Normal: Enabled, full opacity
- Loading: Spinner, disabled
- Disabled: 50% opacity, not clickable
- Error: Shake animation, red border

---

### 4. Signup Screen | Màn Hình Đăng Ký

**Description**: Màn hình đăng ký tài khoản mới

**Layout**:
- Top: Logo + "Create account"
- Middle: Signup form (multi-step)
- Bottom: "Already have an account? Log in"

**Elements**:
- Logo (48x48px, top center)
- Title: "Create account" (Heading 2)
- Subtitle: "Join the community" (Body, secondary)
- Step indicator (1/3, 2/3, 3/3)
- Form fields (per step):
  - Step 1: Email/Phone, Password, Confirm Password
  - Step 2: Username, Display Name, Date of Birth
  - Step 3: Profile Photo (optional), Bio (optional)
- "Next" / "Sign up" button (full width)
- "Already have an account? Log in" (bottom center)

**Validation**:
- Email: Valid email format
- Phone: Valid phone format
- Password: Min 8 chars, 1 uppercase, 1 number
- Username: 3-20 chars, alphanumeric + underscore
- Age: Must be 13+ years old

**Social Signup**:
- "Sign up with Google"
- "Sign up with Facebook"
- "Sign up with Apple"

---

### 5. Forgot Password Screen | Màn Hình Quên Mật Khẩu

**Description**: Màn hình yêu cầu đặt lại mật khẩu

**Layout**:
- Top: Back button + "Forgot password"
- Middle: Email input + description
- Bottom: "Send reset link" button

**Elements**:
- Back button (top left)
- Title: "Forgot password" (Heading 2)
- Description: "Enter your email to receive a reset link" (Body)
- Input: Email (full width)
- "Send reset link" button (full width)
- "Remember password? Log in" (bottom center)

**States**:
- Success: "Reset link sent! Check your email"
- Error: "Email not found" or "Too many attempts"

---

### 6. Reset Password Screen | Màn Hình Đặt Lại Mật Khẩu

**Description**: Màn hình đặt lại mật khẩu mới

**Layout**:
- Top: Back button + "Reset password"
- Middle: New password + confirm password
- Bottom: "Reset password" button

**Elements**:
- Back button (top left)
- Title: "Reset password" (Heading 2)
- Description: "Enter your new password" (Body)
- Input: New password (full width, show/hide toggle)
- Input: Confirm password (full width, show/hide toggle)
- Password strength indicator (weak/medium/strong)
- "Reset password" button (full width)

**Validation**:
- Passwords must match
- Password strength requirements

---

### 7. Home / Video Feed Screen | Màn Hình Video Feed

**Description**: Màn hình chính hiển thị video feed (For You / Following)

**Layout**:
- Full-screen video (background)
- Top overlay: Tabs (For You | Following)
- Right sidebar: Action buttons
- Bottom overlay: User info + music info
- Bottom navigation: 5 tabs

**Elements**:

#### Top Overlay
- Tabs: "For You" | "Following" (toggle, animated underline)
- Search icon (top right)
- Live icon (top left, if live stream available)

#### Video Player
- Full-screen video (9:16 aspect ratio)
- Auto-play on scroll
- Tap to pause/play
- Double-tap to like (heart animation)
- Progress bar (bottom)

#### Right Sidebar (Right side, vertical)
- Profile avatar (circular, 48px, with ring if followed)
- Like button (heart icon, with count)
- Comment button (bubble icon, with count)
- Share button (share icon)
- Save/Bookmark button (bookmark icon)
- Music disc (spinning animation, with music info)

#### Bottom Overlay
- Username (bold, clickable to profile)
- Display name (if different from username)
- Video description (multi-line, expandable)
- Hashtags (clickable, highlighted)
- Music info (scrolling marquee)
- Location tag (if added)

#### Bottom Navigation
- 5 tabs (centered, equal width):
  - Home (active: filled icon)
  - Discover
  - Upload (prominent, larger)
  - Inbox
  - Profile

**Interactions**:
- Vertical scroll to next video (snap behavior)
- Horizontal scroll on tabs
- Tap avatar to view profile
- Tap like to like/unlike
- Double-tap video to like
- Tap comment to open comments
- Tap share to open share sheet
- Tap music to view sound page
- Long-press video to save/share options

**Animations**:
- Smooth scroll (60fps)
- Like heart pop animation
- Music disc rotation
- Tab slide transition
- Follow ring pulse

---

### 8. Discover Screen | Màn Hình Khám Phá

**Description**: Màn hình tìm kiếm và khám phá nội dung

**Layout**:
- Top: Search bar
- Middle: Categories + Trending + Search results
- Bottom: Bottom navigation

**Elements**:

#### Top
- Search bar (full width, rounded)
  - Search icon (left)
  - Placeholder: "Search users, videos, sounds..."
  - Clear button (right, when typing)
- Filter icon (right of search bar)

#### Content
- **Search History** (when search bar focused):
  - "Recent searches" section
  - Search history items (with X to delete)
  - "Clear all" button

- **Categories** (when not searching):
  - Horizontal scrollable category chips
  - Categories: All, Comedy, Dance, Education, Food, Gaming, etc.
  - Active category highlighted

- **Trending Hashtags**:
  - Section title: "Trending hashtags"
  - Hashtag cards (2 columns):
    - Hashtag name (e.g., #dance)
    - Video count (e.g., 2.5M videos)
    - Preview thumbnail

- **Trending Sounds**:
  - Section title: "Trending sounds"
  - Sound cards (horizontal scroll):
    - Album art
    - Song title + artist
    - Usage count

- **Trending Users**:
  - Section title: "Suggested creators"
  - User cards (horizontal scroll):
    - Avatar
    - Username
    - Follow button

- **Search Results** (when searching):
  - "Top" tab: Mixed results
  - "Users" tab: User list
  - "Videos" tab: Video grid
  - "Sounds" tab: Sound list
  - "Hashtags" tab: Hashtag list

**Interactions**:
- Tap search bar to focus
- Type to search
- Tap category to filter
- Tap hashtag to view hashtag feed
- Tap sound to view sound page
- Tap user to view profile
- Pull to refresh

---

### 9. Upload Screen | Màn Hình Upload Video

**Description**: Màn hình quay hoặc chọn video để upload

**Layout**:
- Full-screen camera/video preview
- Bottom: Controls + Upload button

**Elements**:

#### Camera Mode
- Full-screen camera preview
- Top:
  - Flash toggle (left)
  - Flip camera (right)
  - Speed control (center): 0.3x, 0.5x, 1x, 2x, 3x
  - Timer (left of speed): 3s, 10s, Off
  - Beauty mode (right of speed)
- Center: Record button (large, circular)
  - Hold to record
  - Tap to start/stop
  - Progress ring around button
- Bottom:
  - Gallery picker (left)
  - Effects button (center)
  - Templates button (right)

#### Gallery Mode
- Video grid from gallery
- Multi-select support
- Filter by duration
- "Select" button (bottom right)

#### Editing Mode (after recording/selecting)
- Video preview (top half)
- Timeline (bottom half)
- Editing tools (bottom):
  - Trim
  - Filters
  - Speed
  - Effects
  - Text
  - Stickers
  - Music
  - Voiceover
- "Next" button (top right)

#### Post Screen (after editing)
- Video preview (top)
- Caption input (multiline)
- Add location
- Add hashtag
- Mention users
- Privacy settings (Public / Friends / Private)
- "Post" button (bottom right)

**Interactions**:
- Hold record button to record
- Release to stop
- Tap gallery to select video
- Swipe to trim
- Tap effects to apply
- Tap music to add sound
- Tap text to add overlay
- Tap post to upload

---

### 10. Profile Screen | Màn Hình Profile

**Description**: Màn hình profile người dùng

**Layout**:
- Top: Cover image + Profile info
- Middle: Stats + Bio
- Bottom: Video tabs + Video grid
- Top right: Settings/Menu button

**Elements**:

#### Header
- Cover image (full width, 150px height)
- Profile avatar (circular, 100px, centered, overlapping cover)
- Verified badge (if verified, next to username)
- Username (bold, centered)
- Display name (if different, centered, secondary)
- Stats row (centered):
  - Following (number + label)
  - Followers (number + label)
  - Likes (number + label)
- Bio (multi-line, centered, max 80 chars)
- Link (if added, clickable)
- Action buttons (if own profile):
  - Edit profile
  - Share profile
  - Settings
- Action buttons (if other profile):
  - Follow / Following button
  - Message button
  - More options (•••)

#### Tabs
- Tabs: Videos | Liked | Private (if own profile)
- Tab indicator (animated underline)

#### Video Grid
- 3-column grid layout
- Video thumbnails
- View count on each thumbnail
- Infinite scroll
- Pull to refresh

**States**:
- Empty state: "No videos yet" illustration
- Private account: "This account is private" message

**Interactions**:
- Tap avatar to view full size
- Tap stats to view details
- Tap following/followers to view lists
- Tap follow to follow/unfollow
- Tap message to open chat
- Tap video to watch
- Pull down to refresh

---

### 11. Video Detail Screen | Màn Hình Chi Tiết Video

**Description**: Màn hình xem chi tiết một video (khi click từ list)

**Layout**:
- Full-screen video
- Similar to Home screen but single video
- Back button (top left)
- More options (top right)

**Elements**:
- Back button (top left)
- More options (top right): Report, Not interested, Save to playlist
- Video player (full screen)
- Right sidebar (same as Home)
- Bottom overlay (same as Home)
- Related videos (below, horizontal scroll)

**Interactions**:
- Tap back to return
- Tap more options for actions
- Tap related video to watch

---

### 12. Comments Screen | Màn Hình Comments

**Description**: Màn hình xem và thêm comments

**Layout**:
- Bottom sheet modal
- Video preview (top, collapsed)
- Comments list (middle)
- Comment input (bottom)

**Elements**:

#### Header
- Video preview (top, 60px height, tap to expand)
- Title: "Comments" + count (e.g., "1,234 comments")
- Close button (top right)

#### Comments List
- Comment item:
  - Avatar (left, 40px)
  - Username (top, bold)
  - Comment text (middle)
  - Timestamp (bottom, body small, secondary)
  - Like button (right, heart icon + count)
  - Reply button (right, reply icon)
  - Delete button (right, if own comment)
- Nested comments (indented)
- "View all replies" (expandable)
- Load more button (at bottom)

#### Comment Input
- Input field (full width)
- "Add a comment..." placeholder
- Post button (right, disabled when empty)
- Emoji picker button (left)

**Interactions**:
- Swipe up to expand
- Swipe down to close
- Tap avatar to view profile
- Tap like to like comment
- Tap reply to reply
- Tap delete to delete (with confirmation)
- Type to add comment
- Tap emoji to add emoji

---

### 13. Inbox Screen | Màn Hình Inbox

**Description**: Màn hình danh sách tin nhắn và notifications

**Layout**:
- Top: Tabs (Messages | Notifications)
- Middle: List (messages or notifications)
- Bottom: Bottom navigation

**Elements**:

#### Tabs
- Tabs: Messages | Notifications
- Tab indicator (animated)

#### Messages Tab
- Message item:
  - Avatar (left, 56px)
  - Username (top, bold)
  - Last message (middle, truncated)
  - Timestamp (bottom, body small, secondary)
  - Unread indicator (red dot, right)
  - Online status (green dot, if online)
- Search bar (top)
- "New message" button (top right)

#### Notifications Tab
- Notification item:
  - Icon (left, different color per type)
  - Title (top, bold)
  - Description (middle)
  - Timestamp (bottom, body small, secondary)
  - Unread indicator (red dot, right)
- Notification types:
  - Like: Heart icon, red
  - Comment: Bubble icon, blue
  - Follow: User icon, green
  - Mention: At icon, purple
  - System: Bell icon, gray

**Interactions**:
- Tap tab to switch
- Tap message to open chat
- Tap notification to open related content
- Swipe left to delete/archive
- Pull to refresh

---

### 14. Chat Screen | Màn Hình Chat

**Description**: Màn hình chat 1-1 hoặc group

**Layout**:
- Top: Chat header
- Middle: Messages list
- Bottom: Message input

**Elements**:

#### Header
- Back button (left)
- Avatar + Username (center)
- More options (right): Info, Search, Clear chat

#### Messages List
- Sent message (right, colored background):
  - Message bubble
  - Text
  - Timestamp
  - Read receipt (double check)
- Received message (left, gray background):
  - Message bubble
  - Text
  - Timestamp
- Image message: Thumbnail, tap to view full
- Video message: Thumbnail with play icon
- Voice message: Waveform, tap to play
- Typing indicator: "Typing..." at bottom
- Date separator: "Today", "Yesterday"

#### Message Input
- Input field (full width)
- "Message..." placeholder
- Emoji picker button (left)
- Attachment button (left): Image, Video, Voice
- Send button (right, disabled when empty)

**Interactions**:
- Tap back to return
- Tap avatar to view profile
- Tap message to react
- Long press message for options
- Type to send message
- Tap attachment to attach media
- Hold mic to record voice

---

### 15. Sound/Music Page | Màn Hình Chi Tiết Sound

**Description**: Màn hình chi tiết một sound/music

**Layout**:
- Top: Sound info + Album art
- Middle: Videos using this sound
- Bottom: "Use this sound" button

**Elements**:

#### Header
- Back button (left)
- "Use this sound" button (right)

#### Sound Info
- Album art (large, centered, 200x200px)
- Song title (bold, centered)
- Artist name (secondary, centered)
- "Use this sound" button (centered, full width)
- Play/Pause button (overlay on album art)
- Share button
- Add to favorites button

#### Videos Using This Sound
- Section title: "Videos using this sound"
- Video grid (3 columns)
- Video thumbnails
- View count
- Infinite scroll

**Interactions**:
- Tap back to return
- Tap play to preview sound
- Tap "Use this sound" to use in new video
- Tap video to watch
- Pull to refresh

---

### 16. Hashtag Page | Màn Hình Chi Tiết Hashtag

**Description**: Màn hình chi tiết một hashtag

**Layout**:
- Top: Hashtag info
- Middle: Videos with hashtag
- Bottom: "Participate" button

**Elements**:

#### Header
- Back button (left)
- Follow hashtag button (right)

#### Hashtag Info
- Hashtag name (large, bold, centered)
- Video count (centered, secondary)
- Description (if challenge, centered)
- "Participate" button (centered, full width)

#### Videos with Hashtag
- Video feed (similar to Home)
- Vertical scroll
- All videos with this hashtag

**Interactions**:
- Tap back to return
- Tap follow to follow hashtag
- Tap participate to create video with hashtag
- Scroll to watch videos

---

### 17. Settings Screen | Màn Hình Cài Đặt

**Description**: Màn hình cài đặt tài khoản và ứng dụng

**Layout**:
- Top: "Settings" title
- Middle: Settings sections (grouped)
- Bottom: Logout button

**Elements**:

#### Sections
- **Account**:
  - Manage account
  - Privacy
  - Security
  - Data and storage

- **Content & Display**:
  - Language
  - Dark mode
  - Text size
  - Restricted mode

- **Notifications**:
  - Push notifications
  - Email notifications
  - In-app notifications

- **Support**:
  - Help center
  - Report a problem
  - About

- **Danger Zone**:
  - Delete account (red text)

**Setting Item**:
- Icon (left)
- Label
- Value/Chevron (right)
- Toggle (for boolean settings)

**Interactions**:
- Tap item to navigate
- Tap toggle to switch
- Tap delete account (with confirmation)

---

### 18. Edit Profile Screen | Màn Hình Chỉnh Sửa Profile

**Description**: Màn hình chỉnh sửa thông tin profile

**Layout**:
- Top: "Edit profile" + Save button
- Middle: Form fields
- Bottom: Delete account option

**Elements**:

#### Header
- Back button (left)
- "Edit profile" (center)
- Save button (right)

#### Profile Photo
- Current photo (centered, 120x120px)
- "Change photo" button
- Camera icon overlay

#### Form Fields
- Username (input)
- Display name (input)
- Bio (textarea, max 80 chars)
- Link (input, website/social media)
- Gender (dropdown)
- Birthday (date picker)

#### Additional
- Private account toggle
- "Delete account" link (bottom, red)

**Interactions**:
- Tap photo to change
- Type to edit fields
- Tap save to save changes
- Tap delete account (with confirmation)

---

### 19. Following/Followers Screen | Màn Hình Following/Followers

**Description**: Màn hình danh sách following hoặc followers

**Layout**:
- Top: Tabs (Following | Followers)
- Middle: User list
- Bottom: Bottom navigation

**Elements**:

#### Tabs
- Tabs: Following | Followers
- Tab indicator

#### User List
- User item:
  - Avatar (left, 48px)
  - Username (top, bold)
  - Display name (middle, secondary)
  - Follow button (right): Follow / Following
  - Remove button (if in Following tab)
- Search bar (top)
- Empty state: "No users yet"

**Interactions**:
- Tap tab to switch
- Tap user to view profile
- Tap follow to follow/unfollow
- Tap remove to unfollow
- Type to search

---

### 20. Live Stream Screen | Màn Hình Live Stream

**Description**: Màn hình xem live stream

**Layout**:
- Full-screen live video
- Top overlay: Streamer info + Viewer count
- Right sidebar: Actions
- Bottom overlay: Live chat

**Elements**:

#### Top Overlay
- Streamer avatar + username (left)
- Viewer count (right, with eye icon)
- Live badge (red, pulsing)
- Follow button (if not following)

#### Live Video
- Full-screen video
- Live indicator
- Quality selector (gear icon)

#### Right Sidebar
- Like button (heart icon)
- Gift button (gift icon)
- Share button
- Follow button

#### Bottom Overlay
- Live chat (scrollable)
- Chat input (bottom)
- Gift button (right of input)

**Interactions**:
- Tap like to send hearts
- Tap gift to send gift
- Type to send chat message
- Tap share to share stream

---

### 21. Notifications Center | Màn Hình Notifications

**Description**: Màn hình danh sách notifications đầy đủ

**Layout**:
- Top: "Notifications" + Mark all read
- Middle: Notification list (grouped by date)
- Bottom: Notification settings link

**Elements**:

#### Header
- Back button (left)
- "Notifications" (center)
- "Mark all as read" (right)

#### Notification Groups
- Today
- Yesterday
- This week
- This month

#### Notification Item
- Icon (type-specific)
- Title
- Description
- Timestamp
- Unread indicator (red dot)

**Interactions**:
- Tap notification to open
- Swipe left to delete
- Tap "Mark all as read"
- Pull to refresh

---

## Components | Các Component

### 1. Button | Nút Bấm

#### Primary Button
- Background: Primary color
- Text: White
- Border radius: S (8px)
- Padding: 12px 24px
- States: Normal, Hover, Pressed, Disabled, Loading

#### Secondary Button
- Background: Transparent
- Border: 1px, light gray
- Text: White
- States: Same as primary

#### Text Button
- Background: Transparent
- Text: Primary color
- No border
- States: Same as primary

#### Icon Button
- Background: Transparent
- Icon only
- Size: M (24px) or L (32px)
- Ripple effect on press

---

### 2. Input Field | Ô Input

#### Text Input
- Background: Dark gray
- Border: 1px, light gray
- Border radius: M (12px)
- Padding: 12px 16px
- Label: Above input
- Placeholder: Gray text
- Error message: Below input (red)
- States: Normal, Focus, Error, Disabled

#### Search Input
- Background: Dark gray
- Border: None
- Border radius: Full
- Padding: 12px 16px
- Search icon (left)
- Clear button (right)

#### Textarea
- Same as text input
- Multi-line
- Min height: 80px
- Max height: 200px
- Auto-expand

---

### 3. Card | Card

#### Video Card
- Thumbnail (9:16 aspect ratio)
- Video duration (bottom right overlay)
- View count (bottom left overlay)
- Border radius: S (8px)
- Ripple effect on tap

#### User Card
- Avatar (circular, 48px)
- Username (bold)
- Display name (secondary)
- Follow button (right)
- Verified badge (if verified)

#### Sound Card
- Album art (square, 60px)
- Song title (bold)
- Artist name (secondary)
- Usage count (small)

---

### 4. Avatar | Avatar

#### Circular Avatar
- Circular shape
- Border radius: Full
- Border: 2px, transparent
- Border when followed: Primary color
- Size: XS (32px), S (40px), M (48px), L (64px), XL (80px)
- Placeholder: Initials or default icon

#### Group Avatar
- Multiple small avatars stacked
- Show "+N" for additional users

---

### 5. Badge | Badge

#### Notification Badge
- Red circle
- White number or dot
- Size: XS (16px) for dot, S (20px) for number
- Position: Top right of icon

#### Verified Badge
- Blue checkmark
- Size: XS (16px)
- Position: Next to username

#### Live Badge
- Red rectangle
- "LIVE" text (white, bold)
- Size: Small
- Position: Top left of video

---

### 6. Tab | Tab

#### Tab Bar
- Horizontal bar
- Tab items (equal width)
- Active indicator (underline or background)
- Animated transition
- States: Active, Inactive

#### Tab Item
- Icon + Label (optional)
- Active: Primary color
- Inactive: Secondary color
- Ripple effect

---

### 7. Bottom Navigation | Navigation Dưới

#### Navigation Bar
- Fixed at bottom
- 5 items (equal width)
- Background: Black (semi-transparent)
- Border top: 1px, light gray

#### Navigation Item
- Icon only (or icon + label)
- Active: Filled icon, primary color
- Inactive: Outline icon, secondary color
- Upload item: Larger, prominent

---

### 8. Modal | Modal

#### Bottom Sheet
- Slides up from bottom
- Backdrop overlay (dimmed)
- Handle bar (top center)
- Close button (top right)
- Swipe down to close

#### Dialog
- Centered on screen
- Backdrop overlay
- Title + Message
- Actions (1-2 buttons)
- Tap outside to close

---

### 9. Loading States | Trạng Thái Loading

#### Skeleton Loader
- Gray placeholder
- Shimmer animation
- Same shape as content

#### Spinner
- Circular spinner
- Rotating animation
- Size: M (24px) or L (32px)

#### Progress Bar
- Horizontal bar
- Filled portion (primary color)
- Percentage text
- Animated fill

---

### 10. Empty States | Trạng Thái Trống

#### Illustration
- Centered illustration
- Title: "No [content] yet"
- Description: Action to create content
- CTA button

#### Examples:
- No videos: "Start creating!"
- No followers: "Share your profile"
- No messages: "Start a conversation"

---

## Animations | Animations

### 1. Transitions | Chuyển Đổi

#### Page Transition
- Fade in/out (0.3s)
- Slide in from right (0.3s)
- Scale in (0.2s)

#### Tab Transition
- Slide horizontal (0.2s)
- Fade (0.2s)
- Underline slide (0.2s)

### 2. Micro-interactions | Tương Tác Nhỏ

#### Button Press
- Scale down (0.9x, 0.1s)
- Ripple effect
- Color change

#### Like Animation
- Heart pop (scale up + fade out, 0.5s)
- Color change (gray → red)
- Haptic feedback

#### Follow Animation
- Ring pulse around avatar
- Button text change
- Confetti effect (optional)

### 3. Loading Animations | Animations Loading

#### Shimmer
- Horizontal gradient movement
- 1.5s duration
- Infinite loop

#### Spinner
- 360-degree rotation
- 1s duration
- Infinite loop

#### Skeleton
- Fade in/out
- 1.5s duration
- Infinite loop

---

## Responsive Design | Thiết Kế Responsive

### Breakpoints | Điểm Ngắt

- **Mobile**: < 768px (default)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Adaptations | Thích Ứng

#### Tablet
- Larger font sizes
- More columns in grids
- Wider spacing
- Sidebar navigation (optional)

#### Desktop
- Max width container (e.g., 1200px)
- Centered layout
- Larger video previews
- Keyboard shortcuts

---

## Accessibility | Khả Năng Truy Cập

### Color Contrast | Độ Tương Phối Màu
- Minimum contrast ratio: 4.5:1 for normal text
- Minimum contrast ratio: 3:1 for large text
- WCAG AA compliant

### Touch Targets | Kích Thước Touch
- Minimum touch target: 44x44px
- Spacing between targets: 8px

### Screen Reader | Screen Reader
- Accessibility labels for all elements
- Accessibility hints for interactions
- Semantic HTML (for web)
- Focus management

### Text Scaling | Scale Text
- Support dynamic type
- Support text size settings
- Layout adapts to text size

---

## Dark Mode | Chế Độ Tối

### Implementation | Triển Khai
- Default: Dark mode (black background)
- Light mode: Optional (white background)
- Toggle in settings
- System preference detection

### Adaptations | Thích Ứng
- Invert colors
- Adjust shadows
- Adjust borders
- Maintain contrast

---

## Icon Set | Bộ Icon

### Primary Icons | Icon Chính
- Home: House
- Discover: Compass
- Upload: Plus
- Inbox: Message
- Profile: User
- Like: Heart
- Comment: Message Bubble
- Share: Share
- Save: Bookmark
- Search: Magnifying Glass
- Settings: Gear
- More: Three Dots
- Close: X
- Back: Arrow Left
- Play: Play
- Pause: Pause
- Mute: Speaker Off
- Unmute: Speaker On

### Secondary Icons | Icon Phụ
- Verified: Checkmark
- Live: Live
- Gift: Gift
- Music: Music Note
- Location: Pin
- Camera: Camera
- Gallery: Image
- Edit: Pencil
- Delete: Trash
- Report: Flag
- Block: Ban
- Notification: Bell
- Trending: Trending Up
- Fire: Fire
- Crown: Crown

---

## Spacing & Layout Rules | Quy Tắc Spacing & Layout

### 8pt Grid System | Hệ Thống Grid 8pt
- All spacing multiples of 8px
- All sizes multiples of 8px
- Consistent alignment

### Content Width | Chiều Rộng Nội Dung
- Max width: 1200px (desktop)
- Standard padding: 16px
- Section spacing: 32px

### Component Spacing | Spacing Component
- Between related items: 8px
- Between sections: 24px
- Between screens: 32px

---

## Typography Scale | Scale Typography

### Hierarchy | Thứ Bậc
```
H1 - 32px Bold (Screen titles)
H2 - 24px Semibold (Section titles)
H3 - 20px Semibold (Card titles)
Body Large - 16px Regular (Main content)
Body - 14px Regular (Secondary content)
Body Small - 12px Regular (Captions, labels)
Caption - 11px Regular (Metadata)
```

### Line Height | Chiều Cao Dòng
- Headings: 1.2
- Body: 1.5
- Captions: 1.4

---

## Responsive Typography | Typography Responsive

### Scale Based on Screen | Scale Theo Màn Hình
- Mobile: Base size
- Tablet: 1.1x
- Desktop: 1.2x

### Adaptive Typography | Typography Thích Ứng
- Use relative units (rem, em)
- Respect user text size settings
- Minimum readable size: 12px

---

## Voice & Tone | Giọng Văn

### Tone | Giọng
- Friendly
- Casual
- Energetic
- Inclusive

### Language | Ngôn Ngữ
- Simple and clear
- Avoid jargon
- Use active voice
- Be concise

### Microcopy | Microcopy
- Buttons: Action-oriented ("Sign up", not "Submit")
- Errors: Helpful and specific
- Empty states: Encouraging
- Success: Celebratory

---

## Design Tokens | Design Tokens

### Example | Ví Dụ
```json
{
  "colors": {
    "primary": {
      "light": "#FF4757",
      "normal": "#FF2E43",
      "dark": "#CC1C2E"
    },
    "background": {
      "primary": "#000000",
      "secondary": "#121212"
    }
  },
  "spacing": {
    "xs": 4,
    "s": 8,
    "m": 16,
    "l": 24,
    "xl": 32
  },
  "typography": {
    "fontSize": {
      "h1": 32,
      "h2": 24,
      "body": 14
    }
  }
}
```

---

## Conclusion | Kết Luận

Đây là tài liệu UI/UX đầy đủ cho dự án TikTok clone. Tất cả các màn hình, component, và design principles đều được mô tả chi tiết để đảm bảo tính nhất quán và chất lượng của ứng dụng.

**Next Steps**:
1. Create design mockups in Figma/Sketch
2. Build component library
3. Implement screens following this spec
4. Test with real users
5. Iterate based on feedback
