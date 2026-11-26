import { fakerPT_BR as faker } from '@faker-js/faker';

export class UsuarioFactory {

    static criarUsuario() {
        const nome = faker.person.firstName()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s/g, '')
            .toLocaleLowerCase();

        const randomico = faker.string.numeric(5);

        return {
            nome,
            sobrenome: faker.person.lastName(),
            cpf: faker.string.numeric(11),
            dataNascimento: faker.date.birthdate({
                min: 18,
                max: 65,
                mode: 'age'
            }).toISOString().split('T')[0],
            telefone: faker.string.numeric(11),
            cep: faker.location.zipCode('#####-###'),
            rua: faker.location.street(),
            numero: faker.string.numeric(3),
            complemento: faker.location.secondaryAddress(),
            bairro: faker.location.city(),
            cidade: faker.location.city(),
            email: `${nome}.${randomico}@test.com`,
            senha: faker.internet.password({
                length: 8,
                pattern: /[A-Za-z0-9]/
            })
        };
    }
}