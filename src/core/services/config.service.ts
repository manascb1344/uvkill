import { existsSync, readFileSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';
import {
  IConfigLoadResult,
  INpkillrcConfig,
} from '../interfaces/npkillrc-config.interface.js';
import { Profile } from '../interfaces/profile.interface.js';
import { validateConfig, applyFileConfigProperties } from './config/index.js';

const CONFIG_FILENAMES = ['.uvkillrc', '.npkillrc'] as const;

/**
 * Service responsible for loading and parsing UVKill configuration files.
 */
export class ConfigService {
  /**
   * Loads configuration with priority order:
   * 1. Custom path specified via --config parameter
   * 2. Current working directory (UVKill config first, then legacy NPKill config)
   * 3. User's home directory (UVKill config first, then legacy NPKill config)
   * @param customPath Optional custom path to a configuration file
   * @returns Configuration load result containing the parsed config or error information
   */
  loadConfig(customPath?: string): IConfigLoadResult {
    const configPath = this.resolveConfigPath(customPath);

    if (!existsSync(configPath)) {
      return {
        config: null,
        configPath,
        error: customPath
          ? `Custom config file not found: ${configPath}`
          : undefined,
      };
    }

    try {
      const fileContent = readFileSync(configPath, 'utf-8');
      const parsedConfig = JSON.parse(fileContent) as INpkillrcConfig;

      const validationResult = validateConfig(parsedConfig);
      if (!validationResult.isValid) {
        return {
          configPath,
          config: null,
          error: validationResult.error,
        };
      }

      return {
        config: parsedConfig,
        configPath,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      return {
        config: null,
        configPath,
        error: `Failed to parse config file: ${errorMessage}.`,
      };
    }
  }

  /**
   * Resolves the configuration file path based on priority order.
   * Priority: custom path > cwd > home directory
   * @param customPath Optional custom path specified by user
   * @returns Resolved configuration file path
   */
  private resolveConfigPath(customPath?: string): string {
    // Priority 1: Custom path from --config flag
    if (customPath) {
      return customPath;
    }

    for (const filename of CONFIG_FILENAMES) {
      const cwdPath = join(process.cwd(), filename);
      if (existsSync(cwdPath)) {
        return cwdPath;
      }
    }

    for (const filename of CONFIG_FILENAMES) {
      const homePath = join(homedir(), filename);
      if (existsSync(homePath)) {
        return homePath;
      }
    }

    return join(process.cwd(), CONFIG_FILENAMES[0]);
  }

  /**
   * Merges configuration from the UVKill config file with a base configuration.
   * Config file values take precedence over base values.
   * @param baseConfig Base configuration object
   * @param fileConfig Configuration loaded from .uvkillrc or legacy .npkillrc
   * @returns Merged configuration
   */
  mergeConfigs<T extends Record<string, unknown>>(
    baseConfig: T,
    fileConfig: INpkillrcConfig | null,
  ): T {
    if (!fileConfig) {
      return baseConfig;
    }

    const merged = { ...baseConfig };
    applyFileConfigProperties(
      merged as Record<string, unknown>,
      baseConfig as Record<string, unknown>,
      fileConfig,
    );

    return merged;
  }

  /**
   * Gets custom profiles from the configuration file.
   * @param config Configuration loaded from .uvkillrc or legacy .npkillrc
   * @returns Record of user-defined profiles
   */
  getUserDefinedProfiles(
    config: INpkillrcConfig | null,
  ): Record<string, Profile> {
    if (!config || !config.profiles) {
      return {};
    }

    return config.profiles;
  }
}
