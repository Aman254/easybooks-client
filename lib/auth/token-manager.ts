interface TokenState {
  accessToken: string | null;
  expiresAt: number | null;
}

const tokenState: TokenState = {
  accessToken: null,
  expiresAt: null,
};

export const tokenManager = {
  setAccessToken(accessToken: string, expiresIn: number): void {
    tokenState.accessToken = accessToken;
    tokenState.expiresAt = Date.now() + expiresIn * 1000;
  },

  getAccessToken(): string | null {
    return tokenState.accessToken;
  },

  getExpiresAt(): number | null {
    return tokenState.expiresAt;
  },

  isExpired(): boolean {
    if (!tokenState.accessToken || tokenState.expiresAt === null) {
      return true;
    }

    return Date.now() >= tokenState.expiresAt;
  },

  clear(): void {
    tokenState.accessToken = null;
    tokenState.expiresAt = null;
  },
};
