const redis = require("redis")

class CacheService {
  constructor() {
    this.client = null
    this.isConnected = false
    this.initializeRedis()
  }

  async initializeRedis() {
    try {
      this.client = redis.createClient({
        url: process.env.REDIS_URL || "redis://localhost:6379",
      })

      this.client.on("error", (err) => {
        console.log("Redis Client Error:", err)
        this.isConnected = false
      })

      this.client.on("connect", () => {
        console.log("Redis Client Connected")
        this.isConnected = true
      })

      await this.client.connect()
    } catch (error) {
      console.log("Redis connection failed, using in-memory cache fallback")
      this.fallbackCache = new Map()
      this.isConnected = false
    }
  }

  async get(key) {
    try {
      if (this.isConnected && this.client) {
        const result = await this.client.get(key)
        return result ? JSON.parse(result) : null
      } else if (this.fallbackCache) {
        const cached = this.fallbackCache.get(key)
        if (cached && cached.expiry > Date.now()) {
          return cached.data
        } else if (cached) {
          this.fallbackCache.delete(key)
        }
        return null
      }
      return null
    } catch (error) {
      console.error("Cache get error:", error)
      return null
    }
  }

  async set(key, value, ttlSeconds = 3600) {
    try {
      if (this.isConnected && this.client) {
        await this.client.setEx(key, ttlSeconds, JSON.stringify(value))
      } else if (this.fallbackCache) {
        this.fallbackCache.set(key, {
          data: value,
          expiry: Date.now() + ttlSeconds * 1000,
        })
      }
    } catch (error) {
      console.error("Cache set error:", error)
    }
  }

  async del(key) {
    try {
      if (this.isConnected && this.client) {
        await this.client.del(key)
      } else if (this.fallbackCache) {
        this.fallbackCache.delete(key)
      }
    } catch (error) {
      console.error("Cache delete error:", error)
    }
  }
}

module.exports = new CacheService()
