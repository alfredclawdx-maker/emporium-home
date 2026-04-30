# Granite Textures

Store high-quality 2K or 4K granite texture images here. Each texture should include:

## Required Textures

### Base Color Maps
- `purple-amethyst.jpg` - Purple Amethyst granite
- `rose-gold.jpg` - Rose Gold granite
- `ocean-blue.jpg` - Ocean Blue granite
- `forest-green.jpg` - Forest Green granite
- `midnight-black.jpg` - Midnight Black granite
- `champagne-gold.jpg` - Champagne Gold granite

### Optional: Normal Maps (for better lighting)
- `purple-amethyst-normal.jpg`
- `rose-gold-normal.jpg`
- etc.

## Texture Specifications

**Format**: JPG or PNG (JPG recommended for size)
**Resolution**: 2048x2048 or 4096x4096 pixels
**Color Space**: sRGB
**Seamless**: Recommended for tiling

## How to Create/Source

1. **Professional Sources**:
   - Poly Haven (polyhaven.com)
   - Textures Haven
   - AmbientCG
   
2. **Guidelines**:
   - Use real granite photography when possible
   - Ensure seamless tiling for repetition
   - Adjust colors to match brand specifications
   - Optimize file size (compress with TinyJPG)

## Integration

Textures are referenced in `js/emporium-config.js`:

```javascript
{
  id: 'purple-amethyst',
  name: 'Purple Amethyst',
  textureUrl: '/assets/textures/purple-amethyst.jpg'
}
```

Update the `textureUrl` path as needed based on your deployment structure.

## Performance Tips

- Start with 2K resolution for web
- Use progressive JPG encoding
- Consider WebP format for modern browsers
- Implement lazy loading if needed
