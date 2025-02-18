import { DocumentType } from './image-processor';

interface ParsedData {
  conduitType?: string;
  receptacle?: string;
  voltage?: string;
  pricing?: string;
  breaker?: string;
  adder?: string;
  [key: string]: string | undefined;
}

export function parseOCRText(text: string, documentType: DocumentType): Record<string, any>[] {
  const lines = text.split('\n').filter(Boolean);
  const parsedRows: Record<string, any>[] = [];

  for (const line of lines) {
    const parsed: ParsedData = {};
    
    // Detect conduit type (FMC, LFMC)
    if (line.includes('FMC')) {
      parsed.conduitType = 'FMC';
    } else if (line.includes('LFMC')) {
      parsed.conduitType = 'LFMC';
    }

    // Parse receptacle types (L5-20R, L6-30R, etc.)
    const receptacleMatch = line.match(/[LC]\d+-\d+[RW]/);
    if (receptacleMatch) {
      parsed.receptacle = receptacleMatch[0];
    }

    // Parse voltage
    const voltageMatch = line.match(/\b(?:120|208|415)\b/);
    if (voltageMatch) {
      parsed.voltage = voltageMatch[0];
    }

    // Parse pricing
    const priceMatch = line.match(/\$[\d,]+\.\d{2}/);
    if (priceMatch) {
      parsed.pricing = priceMatch[0];
    }

    // Parse breaker information
    if (line.includes('Breaker')) {
      const breakerMatch = line.match(/\d+A|\d+\s*amp/i);
      if (breakerMatch) {
        parsed.breaker = breakerMatch[0];
      }
    }

    // Parse adder values
    const adderMatch = line.match(/adder[:\s]+\$[\d,]+\.\d{2}/i);
    if (adderMatch) {
      parsed.adder = adderMatch[0].split(/[:\s]+/).pop();
    }

    // Only add rows that have at least some parsed data
    if (Object.keys(parsed).length > 0) {
      parsedRows.push({
        ...parsed,
        original_text: line,
        document_type: documentType,
        confidence: 100 // Will be updated with actual OCR confidence
      });
    }
  }

  return parsedRows;
}
