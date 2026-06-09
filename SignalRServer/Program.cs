using SignalRServer.Hubs;
using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
        options.AddDefaultPolicy(policy =>
                policy.AllowAnyHeader()
                    .AllowAnyMethod()
                    .AllowCredentials()
                    .SetIsOriginAllowed(t => true)));

builder.Services.AddSignalR()
    .AddStackExchangeRedis(builder.Configuration.GetConnectionString("redisCache")!);

#if Shared_Redis_Instance
builder.Services.AddSignalR()
    .AddStackExchangeRedis(builder.Configuration.GetConnectionString("redisCache")!, configure =>
    {
        configure.Configuration.ChannelPrefix = RedisChannel.Literal("MyApp");
    });
#endif

var app = builder.Build();

app.UseCors();

app.MapHub<ChatHub>("/chatHub");

app.Run();
