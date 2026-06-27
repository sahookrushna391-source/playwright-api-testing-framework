import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { readFileSync } from 'fs';
import { join } from 'path';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

export class SchemaValidator {
  static validate(data: unknown, schemaFileName: string): void {
    const schemaPath = join(process.cwd(), 'src', 'schemas', schemaFileName);
    const schema = JSON.parse(readFileSync(schemaPath, 'utf-8')) as object;
    const valid = ajv.validate(schema, data);
    if (!valid) {
      const errors = ajv.errorsText(ajv.errors, { separator: '\n  ' });
      throw new Error(`Schema validation failed for "${schemaFileName}":\n  ${errors}`);
    }
  }
}
