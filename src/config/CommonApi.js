import axios from 'axios';
import { linkPrefix } from './ApiUrl';

function getConfig() {
    let config
    return config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
}

const instance = axios.create()

function urlCreate(params) {
    console.log("urlCreate " ,params.startsWith("http") ? params : linkPrefix + params);

    return params.startsWith("http") ? params : linkPrefix + params
}

const post = async (url, params) => {
    const response = await instance.post(urlCreate(url), params, getConfig())
    return response;
}

const get = async (url) => {
    const { data } = await instance.get(urlCreate(url), getConfig());
    return data;
}

const del = async => {
    return instance.delete;
}

const setBaseUrl = (url) => {
    instance.defaults.baseURL = url;
}

const CommonAPI = {
    post,
    get,
    setBaseUrl,
    del
}
export default CommonAPI;

