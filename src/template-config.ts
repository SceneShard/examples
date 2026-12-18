export interface ExampleShowcaseDescriptor {
  slug: string;
  title: string;
  godotVersion: `${number}.${number}`;
  entryScene: `res://${string}.tscn`;
  features: readonly string[];
}

export function defineExampleShowcase(
  descriptor: ExampleShowcaseDescriptor,
): Readonly<ExampleShowcaseDescriptor> {
  return Object.freeze({ ...descriptor });
}
