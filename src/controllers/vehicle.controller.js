const prisma = require('../prisma');

//controller functions for vehicle routes
exports.getAllVehicles = async (req, res) => {
    try {
        const vehicles = await prisma.vehicle.findMany();
        
    res.json({
      status: 'success',
      message: 'vehicle retrieved successfully',
      data: vehicles,
    });
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicles' },
    });
  }
};

exports.getVehicleById = async (req, res) => {
    const vehicleId = parseInt(req.params.id, 10);
    // Logic to get a vehicle by ID
if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!room) {
      return res.status(404).json({
        status: 'error',
        message: 'Vehicle not found',
      });
    }

    res.json({
      status: 'success',
      message: 'Vehicle retrieved successfully',
      data: vehicle,
    });
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicle' },
    });
  }
};

exports.createVehicle = async (req, res) => {
    const { plateNumber, brand, model, vehicleType, capacity }  = req.body;
    // Logic to create a new vehicle
        if (!plateNumber) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid request body',
            error: {
                detail: 'Please fill in information',
            },
        });
    }

    try {
        const existingUser = await prisma.vehicle.findUnique({ where: { brand } })
        if (existingUser) {
            return res.status(400).json({
                status: 'error',
                message: 'brand already exists.'
            });
        }
        const newVehicle = await prisma.vehicle.create({
            data: {
                plateNumber,
                brand,
                model,
                vehicleType,
                capacity: capacity || null,
            },
        });

        res.status(201).json({
            status: 'success',
            message: 'Vehicle created successfully',
            data: newVehicle,
        });
    } catch (error) {
        console.error('Error creating vehicle:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to create vehicle' },
        });
    }
};
exports.updateVehicle = async (req, res) => {
    const vehicleId = req.params.id;
    const vehicleData = req.body;
    // Logic to update a vehicle by ID
    res.send(`Update vehicle with ID: ${vehicleId}`);
};

exports.deleteVehicle = async (req, res) => {
    const vehicleId = req.params.id;
    // Logic to delete a vehicle by ID
    res.send(`Delete vehicle with ID: ${vehicleId}`);
};
