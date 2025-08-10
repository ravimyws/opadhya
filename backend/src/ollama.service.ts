import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OllamaService {
  private readonly logger = new Logger(OllamaService.name);
  private readonly ollamaUrl =
    process.env.OLLAMA_URL || 'http://localhost:11434';

  constructor(private readonly httpService: HttpService) {}

  async generate(prompt: string, model: string = 'llama3.2') {
    const url = `${this.ollamaUrl}/api/generate`;
    this.logger.log(`Sending prompt to Ollama at ${url} with model ${model}`);

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          url,
          {
            model: model,
            prompt: prompt,
            stream: false, // We want the full response at once
            format: 'json', // Important: tell Ollama to guarantee JSON output
          },
          {
            headers: { 'Content-Type': 'application/json' },
          },
        ),
      );

      this.logger.log('Received response from Ollama');
      // The actual JSON content from the model is in response.data.response
      if (response.data && response.data.response) {
        return JSON.parse(response.data.response);
      } else {
        throw new Error('Invalid response structure from Ollama');
      }
    } catch (error) {
      this.logger.error('Error communicating with Ollama', error.stack);
      if (error.response) {
        this.logger.error('Ollama response error data:', error.response.data);
      }
      throw new Error('Failed to get a valid response from Ollama.');
    }
  }
}
