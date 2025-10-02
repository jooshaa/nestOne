import { Test, TestingModule } from "@nestjs/testing";
import { UsersService } from "../users.service"
import { userStub } from "./stubs/user.stub";
import { JwtService } from "@nestjs/jwt";
import { RoleService } from "../../role/role.service";
import { Role } from "../../role/models/role.model";
import { User } from "../models/user.model";
import { getModelToken } from "@nestjs/sequelize";


describe("Users service", ()=>{
    let usersService: UsersService;
    const mockUsersModel = {
        create: jest.fn().mockImplementation(userStub),
        findOne: jest.fn().mockImplementation(userStub),
        findAll: jest.fn().mockImplementation(()=>[userStub()]),
        findByPk: jest.fn().mockImplementation(userStub),
        destroy: jest.fn(),
    };
    const mockRolesModel = {
        findOne: jest.fn().mockImplementation((value: string)=>"USER"),
    };

    beforeAll(async()=>{
        const moduleRef: TestingModule = await Test.createTestingModule({
            imports:[],
            providers:[
                UsersService,
                JwtService,
                RoleService,
                {
                    provide: getModelToken(User),
                    useValue: mockUsersModel,
                },
                {
                    provide: getModelToken(Role),
                    useValue: mockRolesModel,
                },
            ],
        }).compile();
        usersService = moduleRef.get(UsersService)
    });
    it("should be difend", ()=>{
        expect(usersService).toBeDefined();
    });
});