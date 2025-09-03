import type{
    dados,
    index,
    categoria,
    login,
    userData,
    UserResult
} from "./types.ts"

const FILE = "./db";

function getfolderDatePath() {
    const now = new Date();
    const ano = now.getFullYear(); // 2025
    const mes = String(now.getMonth() + 1).padStart(2, "0"); // 08 (atenção: mês começa em 0)
    const dia = String(now.getDate()).padStart(2, "0"); // 30
    return [ano, mes, dia];
}

function validarLogin(login: string): boolean {
    return /^8\d{7}$/.test(login);
}

async function saveIndex(folderPath: string, login: login) {

    const filePath = `./${FILE}/indexed.json`

    if (!validarLogin(login)) {
        throw new Error(`login ${login} inválido`);
    }

    await Deno.mkdir(`./${FILE}`, { recursive: true });

    let db: index = {};

    try {
        const text = await Deno.readTextFile(filePath);
        db = JSON.parse(text);
    } catch (err) {
        if (!(err instanceof Deno.errors.NotFound)) throw err;
    }

    if (!db[login]) db[login] = [];

    db[login].push(folderPath);
    await Deno.writeTextFile(filePath, JSON.stringify(db, null, 2));
}

async function saveData(dado: dados, login: login) {
    const folderPath = getfolderDatePath();
    const folderPathReady = `./${FILE}/${login}/${folderPath[0]}/${folderPath[1]}`;
    const filePath = `${folderPathReady}/${folderPath[2]}.json`;

    if (!validarLogin(login)) throw new Error(`login ${login} inválido`);

    const result = await getUserInfo(login)
    if (!result.success) throw new Error(result.message);

    await Deno.mkdir(folderPathReady, { recursive: true });

    let db: { atendimentos: dados[] } = { atendimentos: [] };

    try {
        const text = await Deno.readTextFile(filePath);
        db = JSON.parse(text);
    } catch (err) {
        if (!(err instanceof Deno.errors.NotFound)) throw err;
    }

    db.atendimentos.push(dado);

    await Deno.writeTextFile(filePath, JSON.stringify(db, null, 2));
    await saveIndex(filePath, login)
}

async function signIn(login: string, name: string, password: string, categoria: categoria) {
    
    const filePath = `${FILE}/user.json`;

    let db: userData = {}

    await Deno.mkdir(`./${FILE}`, { recursive: true });
    
    try {
        const text = await Deno.readTextFile(filePath);
        db = JSON.parse(text);
    } catch (err) {
        if (!(err instanceof Deno.errors.NotFound)) throw err;
    }

    if (db[login]) {
       throw new Error("Usuário já existe");
    }

    db[login] = {
        nome: name,
        password: password,
        categoria: categoria
    }

    await Deno.writeTextFile(filePath, JSON.stringify(db, null, 2))
    
}

async function getUserInfo(login: login): Promise<UserResult> {

    const filePath = `${FILE}/user.json`;

    if (!validarLogin(login)) throw new Error(`login ${login} inválido`);

    try {
        const text = await Deno.readTextFile(filePath);
        const db: userData = JSON.parse(text);

        if (!db[login]) {
            return { success: false, message: "User not found"};
        }

        return { success: true, message: "User founded", data: db[login]};

    } catch (err) {
        if (err instanceof Deno.errors.NotFound) {
            throw new Error("User not found"); // arquivo ainda não existe
        }
        throw err;
    }

}

async function getDataByFilter(login: login, initialDate: Date, finalDate: Date): Promise<dados[]> {
    
    const indexFile = `./${FILE}/indexed.json`;
    let dbIndex: index = {};
    let categoria

    if (!validarLogin(login)) throw new Error(`login ${login} inválido`);

    const result = await getUserInfo(login)
    if (!result.success) throw new Error(result.message);
    if (result.data) categoria = result.data.categoria;

    try {
        const text = await Deno.readTextFile(indexFile);
        dbIndex = JSON.parse(text);
    } catch {
        throw new Error(`File not found`);
    }

    const loginsParaConsultar = categoria === "GG"
        ? Object.keys(dbIndex) // todos os logins
        : [login];             // apenas o próprio
    
    const resultados = await Promise.all(
        loginsParaConsultar.flatMap(userLogin => 
            (dbIndex[userLogin] ?? []).map( async path => {
                const [ano, mes, diaFile] = path.split("/").slice(-3); 
                const fileDate = new Date(`${ano}-${mes.padStart(2, "0")}-${diaFile.replace(".json","").padStart(2, "0")}`);
                
                if (fileDate >= initialDate && fileDate <= finalDate) {
                    try {
                        const text = await Deno.readTextFile(path);
                        const { atendimentos = [] } = JSON.parse(text);
                        return atendimentos;
                    } catch {
                        return [];
                    }
                }
                return [];
            })
        )
    ).then(arrays => arrays.flat());
    
    return resultados;
}

export {
    saveData,
    signIn,
    getUserInfo,
    getDataByFilter
}