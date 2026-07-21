const DEFAULT_BACKEND_URL = "http://localhost:8000"

const getBackendUrl = () => {
  return import.meta.env.VITE_JIMINY_BACKEND_URL || DEFAULT_BACKEND_URL
}

export const fetchTabbieUserData = async () => {
  const response = await fetch(`${getBackendUrl()}/api/tabbie/user-data`)
  if (!response.ok) {
    throw new Error(`Failed to fetch Tabbie user data: ${response.status}`)
  }
  return response.json()
}

export const saveTabbieUserData = async (payload: unknown) => {
  const response = await fetch(`${getBackendUrl()}/api/tabbie/user-data`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error(`Failed to save Tabbie user data: ${response.status}`)
  }
}

export const requestTtsAudio = async (text: string, voice: string) => {
  const response = await fetch(`${getBackendUrl()}/api/tts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text, voice })
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `TTS request failed: ${response.status}`)
  }

  return response.blob()
}
