# Cross-origin access is opt-in. This does not replace authentication.
allowed_origins = ENV.fetch("CORS_ALLOWED_ORIGINS", "").split(",").map(&:strip).reject(&:empty?)
allowed_origins = allowed_origins.reject { |origin| origin == "*" || origin == "null" }

unless allowed_origins.empty?
  Rails.application.config.middleware.insert_before 0, Rack::Cors do
    allow do
      origins(*allowed_origins)
      resource "*",
        headers: ["Content-Type", "Authorization"],
        methods: [:get, :post, :put, :patch, :delete, :options, :head]
    end
  end
end
