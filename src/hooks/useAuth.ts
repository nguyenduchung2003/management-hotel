'use client';

import { useCallback, useEffect, useState } from 'react';
import {
	decodeAccessToken,
	login as loginRequest,
	register as registerRequest,
	type RegisterInput,
} from '@/repository/authRepository';
import { clearUser, setUser } from '@/stores/slices/authSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppRedux';
import { getCookie, removeCookie, setCookie } from '@/utils/cookies';

const ACCESS_TOKEN_COOKIE = 'access_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';

export function useAuth() {
	const dispatch = useAppDispatch();
	const user = useAppSelector((state) => state.auth.user);
	const [isLoggingIn, setIsLoggingIn] = useState(false);
	const [hydrated, setHydrated] = useState(false);

	useEffect(() => {
		const accessToken = getCookie(ACCESS_TOKEN_COOKIE);
		const decodedUser = accessToken ? decodeAccessToken(accessToken) : undefined;

		if (decodedUser) {
			dispatch(setUser(decodedUser));
		} else if (accessToken) {
			removeCookie(ACCESS_TOKEN_COOKIE);
			removeCookie(REFRESH_TOKEN_COOKIE);
		}

		// eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client hydration flag
		setHydrated(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const login = useCallback(
		async (email: string, password: string) => {
			setIsLoggingIn(true);
			try {
				const {
					user: loggedInUser,
					accessToken,
					refreshToken,
				} = await loginRequest(email, password);
				dispatch(setUser(loggedInUser));
				setCookie(ACCESS_TOKEN_COOKIE, accessToken);
				setCookie(REFRESH_TOKEN_COOKIE, refreshToken);
				return loggedInUser;
			} finally {
				setIsLoggingIn(false);
			}
		},
		[dispatch],
	);

	const register = useCallback(
		async (input: RegisterInput) => {
			setIsLoggingIn(true);
			try {
				const { user: newUser, accessToken, refreshToken } = await registerRequest(input);
				dispatch(setUser(newUser));
				setCookie(ACCESS_TOKEN_COOKIE, accessToken);
				setCookie(REFRESH_TOKEN_COOKIE, refreshToken);
				return newUser;
			} finally {
				setIsLoggingIn(false);
			}
		},
		[dispatch],
	);

	const logout = useCallback(() => {
		dispatch(clearUser());
		removeCookie(ACCESS_TOKEN_COOKIE);
		removeCookie(REFRESH_TOKEN_COOKIE);
	}, [dispatch]);

	return { user, hydrated, isLoggingIn, login, register, logout };
}
