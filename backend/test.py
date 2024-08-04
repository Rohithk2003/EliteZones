from twilio.rest import Client

account_sid = 'AC738903da3037c4407c5c7473591969fe'
auth_token = '7a0e33b90e9d6538909d543264114d04'
client = Client(account_sid, auth_token)



account_sid = 'AC738903da3037c4407c5c7473591969fe'
client = Client(account_sid, auth_token)

message = client.messages.create(from_='+17627165594',
  body='jhjgh',
  to='+918547748994'
)

print(message.sid)