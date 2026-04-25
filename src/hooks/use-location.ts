import { useState } from "react";

export interface State {
  id: number;
  sigla: string;
  nome: string;
}

export interface City {
  id: number;
  nome: string;
}

export interface Country {
  id: number;
  nome: string;
}

const STATIC_COUNTRIES: Country[] = [
  { id: 1, nome: "Brasil" },
  { id: 2, nome: "Angola" },
  { id: 3, nome: "Argentina" },
  { id: 4, nome: "Bolivia" },
  { id: 5, nome: "Canada" },
  { id: 6, nome: "Chile" },
  { id: 7, nome: "Colombia" },
  { id: 8, nome: "Cuba" },
  { id: 9, nome: "Equador" },
  { id: 10, nome: "Espanha" },
  { id: 11, nome: "Estados Unidos" },
  { id: 12, nome: "França" },
  { id: 13, nome: "Guatemala" },
  { id: 14, nome: "Honduras" },
  { id: 15, nome: "Italia" },
  { id: 16, nome: "Jamaica" },
  { id: 17, nome: "Mexico" },
  { id: 18, nome: "Mocambique" },
  { id: 19, nome: "Nigeria" },
  { id: 20, nome: "Panama" },
  { id: 21, nome: "Paraguai" },
  { id: 22, nome: "Peru" },
  { id: 23, nome: "Portugal" },
  { id: 24, nome: "Reino Unido" },
  { id: 25, nome: "Republica Dominicana" },
  { id: 26, nome: "Uruguai" },
  { id: 27, nome: "Venezuela" },
  { id: 28, nome: "Outro" },
];

const STATIC_STATES: State[] = [
  { id: 12, sigla: "AC", nome: "Acre" },
  { id: 27, sigla: "AL", nome: "Alagoas" },
  { id: 16, sigla: "AP", nome: "Amapá" },
  { id: 13, sigla: "AM", nome: "Amazonas" },
  { id: 29, sigla: "BA", nome: "Bahia" },
  { id: 23, sigla: "CE", nome: "Ceará" },
  { id: 53, sigla: "DF", nome: "Distrito Federal" },
  { id: 32, sigla: "ES", nome: "Espírito Santo" },
  { id: 52, sigla: "GO", nome: "Goiás" },
  { id: 21, sigla: "MA", nome: "Maranhão" },
  { id: 51, sigla: "MT", nome: "Mato Grosso" },
  { id: 50, sigla: "MS", nome: "Mato Grosso do Sul" },
  { id: 31, sigla: "MG", nome: "Minas Gerais" },
  { id: 15, sigla: "PA", nome: "Pará" },
  { id: 25, sigla: "PB", nome: "Paraíba" },
  { id: 41, sigla: "PR", nome: "Paraná" },
  { id: 26, sigla: "PE", nome: "Pernambuco" },
  { id: 22, sigla: "PI", nome: "Piauí" },
  { id: 33, sigla: "RJ", nome: "Rio de Janeiro" },
  { id: 24, sigla: "RN", nome: "Rio Grande do Norte" },
  { id: 43, sigla: "RS", nome: "Rio Grande do Sul" },
  { id: 11, sigla: "RO", nome: "Rondônia" },
  { id: 14, sigla: "RR", nome: "Roraima" },
  { id: 42, sigla: "SC", nome: "Santa Catarina" },
  { id: 35, sigla: "SP", nome: "São Paulo" },
  { id: 28, sigla: "SE", nome: "Sergipe" },
  { id: 17, sigla: "TO", nome: "Tocantins" },
];

export const useLocation = () => {
  // cities kept for API compatibility but city is typed as free text in the form
  const [cities, setCities] = useState<City[]>([]);

  const fetchCities = (_uf: string) => {
    setCities([]);
  };

  return {
    countries: STATIC_COUNTRIES,
    states: STATIC_STATES,
    cities,
    isLoadingCountries: false,
    isLoadingStates: false,
    isLoadingCities: false,
    fetchCities,
  };
};

