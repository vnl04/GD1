import axios from 'axios'

async function testLogin() {
  try {
    const response = await axios.post('http://localhost:3001/v1/auth/login', {
      email: 'admin@test.com',
      password: '123456',
    })
    
    console.log('Login successful!')
    console.log('Token:', response.data.data.token)
    console.log('User:', response.data.data.user)
    
    return response.data.data
  } catch (error) {
    console.error('Login failed:', error.response?.data || error.message)
    return null
  }
}

async function testCreateCard(token: string) {
  try {
    const response = await axios.post(
      'http://localhost:3001/v1/cards',
      {
        name: 'Test Card from Template',
        templateId: 'ewedinvite-xanhla',
        published: false,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    
    console.log('Card created successfully!')
    console.log('Card:', response.data.data)
    
    return response.data.data
  } catch (error) {
    console.error('Card creation failed:', error.response?.data || error.message)
    return null
  }
}

async function main() {
  console.log('=== Testing Login ===')
  const authData = await testLogin()
  
  if (authData && authData.token) {
    console.log('\n=== Testing Card Creation ===')
    await testCreateCard(authData.token)
  }
}

main()
