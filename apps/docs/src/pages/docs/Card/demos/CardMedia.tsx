import { Card, Text, Button } from '@beast-ui/core';

export default function CardMedia() {
  return (
    <div style={{ maxWidth: '300px' }}>
      <Card
        media="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500&q=80"
        header={<Text weight="semibold">Card with Media</Text>}
        footer={<Button variant="solid" color="primary">Read More</Button>}
      >
        <Text size="sm">
          Cards can include media images at the top, along with optional headers and footers for structured content.
        </Text>
      </Card>
    </div>
  );
}
