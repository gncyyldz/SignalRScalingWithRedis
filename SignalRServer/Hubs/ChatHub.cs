using Microsoft.AspNetCore.SignalR;

namespace SignalRServer.Hubs
{
    public class ChatHub : Hub
    {
        public async Task SendMessageAsync(string message)
            => await Clients.All.SendAsync("ReceiveMessage", message);
    }
}
