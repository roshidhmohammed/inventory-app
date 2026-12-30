# Inventory Form Application — Design System

## 1. Design Philosophy

Create a clean, modern, minimal, and responsive inventory management interface.

The design should focus on:
- Simple and intuitive user experience.
- Soft lavender and cool neutral backgrounds.
- Indigo as the primary interactive color.
- Clear visual hierarchy and readable typography.
- Consistent spacing, borders, and component styles.
- Accessible form controls and validation feedback.
- Responsive layouts for desktop, tablet, and mobile.

## 2. UI Color Palette

Use a combination of soft lavender, slate, and indigo colors. Avoid pure white backgrounds throughout the application.

| Role | Color | Hex | Usage |
|---|---|---|---|
| Primary | Indigo | `#4F46E5` | Main buttons, links, active states |
| Primary Hover | Dark Indigo | `#4338CA` | Button hover and pressed states |
| Page Background | Cool Lavender | `#F5F3FF` | Main application background |
| Surface | Soft Lavender | `#FAF9FF` | Form cards and content panels |
| Input Background | Slate 50 | `#F8FAFC` | Input fields and dropdowns |
| Main Text | Slate 900 | `#0F172A` | Headings and primary content |
| Secondary Text | Slate 600 | `#475569` | Labels, descriptions, helper text |
| Border | Slate 200 | `#E2E8F0` | Input borders, dividers, card borders |
| Focus Ring | Indigo 300 | `#A5B4FC` | Keyboard focus outline |
| Success Text | Green 700 | `#15803D` | Successful operation feedback |
| Success Background | Green 50 | `#F0FDF4` | Success notifications |
| Error Text | Red 700 | `#B91C1C` | Validation and request errors |
| Error Background | Red 50 | `#FEF2F2` | Error notifications |

### Color Usage Guidelines

- Avoid pure white (`#FFFFFF`) as the primary background or card background.
- Use `#F5F3FF` for the application background.
- Use `#FAF9FF` for cards and content sections.
- Use `#F8FAFC` for input backgrounds.
- Maintain sufficient text and background contrast.
- Use indigo consistently for primary actions.
- Do not communicate success or errors through color alone.
- Include clear text messages and appropriate icons for feedback.
- Provide visible focus indicators for keyboard navigation.
- Maintain consistent colors across desktop and mobile layouts.

## 3. Typography

Use a modern sans-serif font such as **Inter**.

| Element | Font Size | Font Weight |
|---|---|---|
| Page Heading | 24–28px | 700 |
| Section Heading | 18–20px | 600 |
| Form Label | 14px | 500 |
| Input Text | 14–16px | 400 |
| Button Text | 14px | 600 |
| Helper Text | 12–13px | 400 |
| Error Message | 12–13px | 500 |

## 4. Layout and Spacing

Use a consistent spacing system based on multiples of 4px.

| Token | Value |
|---|---|
| xs | 4px |
| sm | 8px |
| md | 12px |
| lg | 16px |
| xl | 24px |
| 2xl | 32px |
| 3xl | 48px |

### Layout Guidelines

- Keep the main content centered.
- Use a maximum content width of approximately 640px for the inventory form.
- Provide sufficient spacing between form fields.
- Use consistent horizontal and vertical padding.
- Avoid unnecessary visual elements.
- Ensure the form is easy to use on smaller screens.

## 5. Component Design

### Form Card

- Background: `#FAF9FF`
- Border: `1px solid #E2E8F0`
- Border Radius: `12px`
- Padding: `24px`
- Use a subtle shadow.
- Maintain clear separation between the form and page background.

### Input Fields

- Background: `#F8FAFC`
- Text Color: `#0F172A`
- Border: `1px solid #E2E8F0`
- Border Radius: `8px`
- Height: `44px`
- Padding: `12px`
- Focus Border: `#4F46E5`
- Focus Ring: `#A5B4FC`

### Primary Button

- Background: `#4F46E5`
- Text Color: `#FFFFFF`
- Hover Background: `#4338CA`
- Border Radius: `8px`
- Height: `44px`
- Font Weight: `600`
- Provide visible disabled and loading states.

### Validation Messages

- Error Text: `#B91C1C`
- Error Background: `#FEF2F2`
- Display validation messages near the corresponding input.
- Provide meaningful and actionable error messages.

### Success Notifications

- Text Color: `#15803D`
- Background: `#F0FDF4`
- Include a success icon.
- Display a clear confirmation after successful inventory creation.

## 6. Inventory Form Structure

The inventory creation form should contain:

1. **Item Name**
   - Text input.
   - Required field.
   - Display validation feedback when invalid.

2. **Quantity**
   - Numeric input.
   - Required field.
   - Accept positive integer values.
   - Prevent invalid or negative values.

3. **Submit Button**
   - Label: Create Inventory.
   - Show loading state while submitting.
   - Prevent duplicate submissions.
   - Display success or error feedback.

## 7. Responsive Design

### Desktop
- Center the form within the main content area.
- Use a maximum width of approximately 640px.
- Maintain comfortable spacing.

### Tablet
- Use a fluid form width.
- Maintain consistent padding.
- Avoid horizontal overflow.

### Mobile
- Use full available width with appropriate side margins.
- Reduce card padding to 16px.
- Keep inputs and buttons touch-friendly.
- Ensure the submit button is easily accessible.

## 8. Accessibility

- Use semantic HTML elements.
- Associate every input with a visible label.
- Support keyboard navigation.
- Provide visible focus indicators.
- Use appropriate ARIA attributes where necessary.
- Ensure error messages are accessible to screen readers.
- Maintain sufficient color contrast.
- Do not rely exclusively on color to communicate validation states.

## 9. Overall Visual Direction

The application should have a soft, modern, professional appearance.

**Visual characteristics:**
- Soft lavender application background.
- Slightly lighter lavender form cards.
- Subtle slate input backgrounds.
- Indigo primary actions.
- Rounded corners and subtle shadows.
- Minimal visual clutter.
- Consistent spacing and typography.

The final interface should feel lightweight, accessible, and professional without relying on pure white backgrounds.