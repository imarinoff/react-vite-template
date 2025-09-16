import Dexie, { Table } from 'dexie'
import * as Sentry from '@sentry/react'

// Define interfaces for your data models
export interface User {
  id?: number
  email: string
  name: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Setting {
  id?: number
  key: string
  value: any
  userId?: number
  createdAt: Date
  updatedAt: Date
}

export interface CacheEntry {
  id?: number
  key: string
  data: any
  expiresAt?: Date
  createdAt: Date
}

// Extend Dexie class
class AppDatabase extends Dexie {
  users!: Table<User>
  settings!: Table<Setting>
  cache!: Table<CacheEntry>

  constructor() {
    super('AppDatabase')
    
    this.version(1).stores({
      users: '++id, email, name, createdAt',
      settings: '++id, key, userId, createdAt',
      cache: '++id, key, expiresAt, createdAt',
    })

    // Add hooks for automatic timestamps
    this.users.hook('creating', (primKey, obj, trans) => {
      obj.createdAt = new Date()
      obj.updatedAt = new Date()
    })

    this.users.hook('updating', (modifications) => {
      modifications.updatedAt = new Date()
    })

    this.settings.hook('creating', (primKey, obj, trans) => {
      obj.createdAt = new Date()
      obj.updatedAt = new Date()
    })

    this.settings.hook('updating', (modifications) => {
      modifications.updatedAt = new Date()
    })

    this.cache.hook('creating', (primKey, obj, trans) => {
      obj.createdAt = new Date()
    })
  }
}

// Create database instance
export const db = new AppDatabase()

// Database service class
export class DatabaseService {
  private db: AppDatabase

  constructor(database: AppDatabase) {
    this.db = database
  }

  // User operations
  async createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    try {
      return await this.db.users.add(user as User)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to create user')
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    try {
      return await this.db.users.get(id)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to get user')
    }
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    try {
      return await this.db.users.where('email').equals(email).first()
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to get user by email')
    }
  }

  async updateUser(id: number, changes: Partial<User>): Promise<number> {
    try {
      return await this.db.users.update(id, changes)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to update user')
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.db.users.delete(id)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to delete user')
    }
  }

  // Settings operations
  async setSetting(key: string, value: any, userId?: number): Promise<number> {
    try {
      const existing = await this.db.settings.where('key').equals(key).and(s => s.userId === userId).first()
      
      if (existing) {
        await this.db.settings.update(existing.id!, { value })
        return existing.id!
      } else {
        return await this.db.settings.add({ key, value, userId } as Setting)
      }
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to set setting')
    }
  }

  async getSetting(key: string, userId?: number): Promise<any> {
    try {
      const setting = await this.db.settings.where('key').equals(key).and(s => s.userId === userId).first()
      return setting?.value
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to get setting')
    }
  }

  async getSettings(userId?: number): Promise<Record<string, any>> {
    try {
      const settings = await this.db.settings.where('userId').equals(userId).toArray()
      return settings.reduce((acc, setting) => {
        acc[setting.key] = setting.value
        return acc
      }, {} as Record<string, any>)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to get settings')
    }
  }

  async deleteSetting(key: string, userId?: number): Promise<void> {
    try {
      await this.db.settings.where('key').equals(key).and(s => s.userId === userId).delete()
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to delete setting')
    }
  }

  // Cache operations
  async setCache(key: string, data: any, ttlMinutes?: number): Promise<number> {
    try {
      const expiresAt = ttlMinutes ? new Date(Date.now() + ttlMinutes * 60 * 1000) : undefined
      
      // Delete existing cache entry
      await this.db.cache.where('key').equals(key).delete()
      
      // Add new cache entry
      return await this.db.cache.add({ key, data, expiresAt } as CacheEntry)
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to set cache')
    }
  }

  async getCache(key: string): Promise<any> {
    try {
      const entry = await this.db.cache.where('key').equals(key).first()
      
      if (!entry) {
        return null
      }
      
      // Check if expired
      if (entry.expiresAt && entry.expiresAt < new Date()) {
        await this.db.cache.delete(entry.id!)
        return null
      }
      
      return entry.data
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to get cache')
    }
  }

  async deleteCache(key: string): Promise<void> {
    try {
      await this.db.cache.where('key').equals(key).delete()
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to delete cache')
    }
  }

  async clearExpiredCache(): Promise<void> {
    try {
      const now = new Date()
      await this.db.cache.where('expiresAt').below(now).delete()
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to clear expired cache')
    }
  }

  // Database management
  async clearAllData(): Promise<void> {
    try {
      await this.db.transaction('rw', [this.db.users, this.db.settings, this.db.cache], async () => {
        await this.db.users.clear()
        await this.db.settings.clear()
        await this.db.cache.clear()
      })
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to clear all data')
    }
  }

  async exportData(): Promise<any> {
    try {
      const [users, settings, cache] = await Promise.all([
        this.db.users.toArray(),
        this.db.settings.toArray(),
        this.db.cache.toArray(),
      ])

      return {
        users,
        settings,
        cache,
        exportedAt: new Date().toISOString(),
      }
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to export data')
    }
  }

  async importData(data: any): Promise<void> {
    try {
      await this.db.transaction('rw', [this.db.users, this.db.settings, this.db.cache], async () => {
        if (data.users) {
          await this.db.users.bulkAdd(data.users)
        }
        if (data.settings) {
          await this.db.settings.bulkAdd(data.settings)
        }
        if (data.cache) {
          await this.db.cache.bulkAdd(data.cache)
        }
      })
    } catch (error) {
      Sentry.captureException(error)
      throw new Error('Failed to import data')
    }
  }
}

// Create service instance
export const databaseService = new DatabaseService(db)

// Initialize database cleanup on app start
if (typeof window !== 'undefined') {
  // Clear expired cache every hour
  setInterval(() => {
    databaseService.clearExpiredCache().catch(console.error)
  }, 60 * 60 * 1000)
}
